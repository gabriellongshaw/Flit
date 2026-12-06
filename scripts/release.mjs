import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { SEMVER, parseCommit, bumpFor, newest, nextVersion, headline, playerNotes, playerTitle, notesFor as buildNotes } from './release-lib.mjs';

const repo = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
const apiUrl = process.env.FLIT_API_URL || '';
const secret = process.env.RELEASE_SECRET || '';
const dry = process.argv.includes('--dry');
const backfill = process.argv.includes('--backfill');
const announceMode = process.argv.includes('--announce');
const refresh = process.argv.includes('--refresh');
const bumpArg = process.argv.find(arg => arg.startsWith('--bump='));
const bumpOverride = bumpArg ? bumpArg.slice(7).trim().toLowerCase() : '';
if (bumpOverride && !['auto', 'major', 'minor', 'patch'].includes(bumpOverride)) {
  console.error(`--bump must be auto, major, minor or patch, not "${bumpOverride}"`);
  process.exit(1);
}
const countArg = process.argv.find(arg => arg.startsWith('--count='));
const countValue = countArg ? countArg.slice(8).trim().toLowerCase() : 'all';
const count = countValue === 'all' || countValue === '' ? Infinity : Math.max(1, Number(countValue) || 1);

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();

const titles = JSON.parse(readFileSync(new URL('./release-titles.json', import.meta.url), 'utf8'));
const written = JSON.parse(readFileSync(new URL('./player-notes.json', import.meta.url), 'utf8'));
const announcementFor = (tag, commits) => ({
  title: playerTitle(tag, commits, written[tag], titles[tag]),
  body: playerNotes(commits, written[tag])
});

const isAncestor = (tag, ref) => {
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', tag, ref], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
};

const commitTime = ref => Number(git('log', '-1', '--format=%ct', ref)) * 1000;

const dateOf = ref => new Date(commitTime(ref)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const tags = () => git('tag', '--list', 'v*', '--sort=v:refname').split('\n').filter(tag => SEMVER.test(tag));

function commitsBetween(from, to) {
  const range = from ? `${from}..${to}` : to;
  const raw = git('log', '--no-merges', '--format=%H%x1f%s%x1f%b%x1e', range);
  return raw
    .split('\x1e')
    .map(entry => entry.trim())
    .filter(Boolean)
    .map(entry => {
      const [sha, subject, body = ''] = entry.split('\x1f');
      return parseCommit(sha, subject, body);
    });
}

const notesFor = (list, from, to, date) => buildNotes(list, from, to, date, repo);

async function github(path, options = {}) {
  const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options.headers || {})
    }
  });
  return res;
}

async function createRelease(payload) {
  const res = await github('/releases', { method: 'POST', body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`release ${payload.tag_name} failed: ${res.status} ${await res.text()}`);
}

async function announce(version, title, body, at, update) {
  if (!apiUrl || !secret) {
    console.log('announcement skipped: FLIT_API_URL or RELEASE_SECRET not set');
    return;
  }
  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'publishRelease', version: version.slice(1), title, body, ...(at ? { at } : {}), ...(update ? { update: true } : {}) })
  });
  console.log(`announcement ${version}: ${res.status}`);
  if (!res.ok) throw new Error(`announcement failed: ${res.status} ${await res.text()}`);
}

const writeVersion = version => writeFileSync(new URL('../version.json', import.meta.url), `${JSON.stringify({ version: version.slice(1) }, null, 2)}\n`);

function baseTag(head, reachable) {
  try {
    const near = git('describe', '--tags', '--abbrev=0', '--match', 'v[0-9]*', head);
    if (SEMVER.test(near)) {
      const same = git('tag', '--points-at', near + '^{commit}').split('\n').filter(tag => SEMVER.test(tag));
      return newest(same.length ? same : [near]);
    }
  } catch {}
  return newest(reachable);
}

async function releaseNext() {
  const head = git('rev-parse', 'HEAD');
  if (/\[skip release\]/i.test(git('log', '-1', '--format=%B', head))) {
    console.log('skipped by commit message');
    return;
  }
  if (git('tag', '--points-at', head).split('\n').some(tag => SEMVER.test(tag))) {
    console.log('HEAD is already tagged');
    return;
  }
  const all = tags();
  const reachable = all.filter(tag => isAncestor(tag, head));
  const last = baseTag(head, reachable);
  const stale = all.filter(tag => !reachable.includes(tag) && all.indexOf(tag) > (last ? all.indexOf(last) : -1));
  const commits = commitsBetween(last, head);
  const bump = bumpFor(commits, bumpOverride === 'auto' ? null : bumpOverride);
  if (!bump) {
    console.log(`no release-worthy commits since ${last || 'the start'}`);
    return;
  }
  const version = nextVersion(last, bump);
  const replaced = stale.includes(version);
  if (!replaced && all.includes(version)) {
    console.error(`${version} already exists on another commit that is part of this branch. Delete that tag, or release with a different bump.`);
    process.exit(1);
  }
  const title = headline(version, commits);
  const notes = notesFor(commits, last, version, dateOf(head));
  console.log(`${last || 'none'} -> ${version} (${bump})${replaced ? ' replacing the earlier tag of the same name' : ''}`);
  const others = stale.filter(tag => tag !== version);
  if (others.length) console.log(`tags not on this branch left alone: ${others.join(', ')}`);
  console.log(notes);
  if (dry) return;
  if (replaced) {
    const moved = await github(`/git/refs/tags/${version}`, { method: 'PATCH', body: JSON.stringify({ sha: head, force: true }) });
    if (!moved.ok) throw new Error(`moving ${version} failed: ${moved.status} ${await moved.text()}`);
    const existing = await github(`/releases/tags/${version}`);
    if (existing.ok) {
      const { id } = await existing.json();
      const patched = await github(`/releases/${id}`, { method: 'PATCH', body: JSON.stringify({ name: title, body: notes }) });
      if (!patched.ok) throw new Error(`updating release ${version} failed: ${patched.status} ${await patched.text()}`);
    } else {
      await createRelease({ tag_name: version, name: title, body: notes, draft: false, prerelease: false });
    }
    console.log(`updated ${version}`);
    writeVersion(version);
  } else {
    await createRelease({ tag_name: version, target_commitish: head, name: title, body: notes, draft: false, prerelease: false });
    console.log(`released ${version}`);
    writeVersion(version);
  }
  const note = announcementFor(version, commits);
  await announce(version, note.title, note.body, commitTime(head), replaced);
}

function orderedTimes(list) {
  let last = 0;
  return new Map(list.map(tag => {
    last = Math.max(commitTime(tag), last + 1000);
    return [tag, last];
  }));
}

async function announceRecent() {
  const list = tags();
  const times = orderedTimes(list);
  for (const tag of Number.isFinite(count) ? list.slice(-count) : list) {
    const index = list.indexOf(tag);
    const prev = index ? list[index - 1] : null;
    const commits = commitsBetween(prev, tag);
    const { title, body } = announcementFor(tag, commits);
    const at = times.get(tag);
    console.log(`announce ${tag}: ${title}\n${body}`);
    if (dry) continue;
    await announce(tag, title, body, at, refresh);
  }
}

async function backfillAll() {
  const list = tags();
  for (let i = 0; i < list.length; i++) {
    const tag = list[i];
    const existing = dry ? { ok: false } : await github(`/releases/tags/${tag}`);
    if (existing.ok && !refresh) {
      console.log(`skip ${tag}: release exists`);
      continue;
    }
    const prev = i ? list[i - 1] : null;
    const commits = commitsBetween(prev, tag);
    const notes = notesFor(commits, prev, tag, dateOf(tag));
    const name = titles[tag] ? `Flit ${tag.slice(1)}: ${titles[tag]}` : headline(tag, commits);
    console.log(`release ${tag}: ${name}`);
    if (dry) continue;
    if (existing.ok) {
      const { id } = await existing.json();
      const patched = await github(`/releases/${id}`, { method: 'PATCH', body: JSON.stringify({ name, body: notes }) });
      if (!patched.ok) throw new Error(`updating release ${tag} failed: ${patched.status} ${await patched.text()}`);
      continue;
    }
    await createRelease({ tag_name: tag, name, body: notes, draft: false, prerelease: false, make_latest: i === list.length - 1 ? 'true' : 'false' });
  }
}

if (!repo || (!token && !dry)) {
  console.error('GITHUB_REPOSITORY and GITHUB_TOKEN are required');
  process.exit(1);
}

(announceMode ? announceRecent() : backfill ? backfillAll() : releaseNext()).catch(e => {
  console.error(e.message);
  process.exit(1);
});