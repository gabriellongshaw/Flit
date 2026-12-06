const apiUrl = process.env.FLIT_API_URL || '';
const secret = process.env.RELEASE_SECRET || '';
const args = process.argv.slice(2);
const apply = args.includes('--yes');
const aboveArg = args.find(arg => arg.startsWith('--above='));
const above = aboveArg ? aboveArg.slice(8).replace(/^v/, '') : '';
const versions = args.filter(arg => /^v?\d+\.\d+\.\d+$/.test(arg)).map(arg => arg.replace(/^v/, ''));

if (!apiUrl || !secret) {
  console.error('FLIT_API_URL and RELEASE_SECRET must be set.');
  process.exit(1);
}
if (!above && !versions.length) {
  console.error('Usage: node scripts/remove-announcements.mjs --above=1.17.0 [--yes]  or  node scripts/remove-announcements.mjs 9.0.0 10.0.0 [--yes]');
  process.exit(1);
}

const res = await fetch(apiUrl, {
  method: 'POST',
  headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ action: 'removeReleases', ...(above ? { above } : {}), ...(versions.length ? { versions } : {}), dry: !apply })
});

if (!res.ok) {
  console.error(`request failed: ${res.status} ${await res.text()}`);
  process.exit(1);
}

const out = await res.json();
if (!out.removed.length) {
  console.log('No matching release announcements.');
} else {
  console.log(`${apply ? 'Removed' : 'Would remove'} ${out.removed.length} release announcement${out.removed.length === 1 ? '' : 's'}:`);
  for (const version of out.removed) console.log(`  v${version}`);
}
if (!apply) console.log('Dry run only. Nothing was deleted. Add --yes to delete.');