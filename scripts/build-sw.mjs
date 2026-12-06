import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SW = join(ROOT, 'sw.js');
const BLOCK = /const CACHE_VERSION = '[^']*';\nconst PRECACHE = \[[\s\S]*?\n\];/;

const SKIP_DIRS = new Set(['.git', '.github', '.claude', '.vercel', 'node_modules', 'api', 'server', 'tests', 'scripts']);
const SKIP_FILES = new Set(['sw.js', 'version.json', 'package.json', 'package-lock.json', '404.html']);
const EXTENSIONS = new Set(['.html', '.css', '.js', '.json', '.svg', '.png', '.ttf', '.woff2', '.mp3', '.ogg', '.wav', '.glb', '.gltf', '.webp', '.jpg', '.jpeg']);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(full, out);
    } else if (!SKIP_FILES.has(entry.name) && EXTENSIONS.has(entry.name.slice(entry.name.lastIndexOf('.')).toLowerCase())) {
      out.push(relative(ROOT, full).split(sep).join('/'));
    }
  }
  return out;
}

export function collect() {
  const files = walk(ROOT).sort();
  const hash = createHash('sha256');
  for (const file of files) {
    hash.update(file);
    hash.update('\0');
    hash.update(readFileSync(join(ROOT, file)));
    hash.update('\0');
  }
  return { version: hash.digest('hex').slice(0, 12), files };
}

export function block({ version, files }) {
  return `const CACHE_VERSION = '${version}';\nconst PRECACHE = ${JSON.stringify(files, null, 2)};`;
}

export function render(source, built) {
  if (!BLOCK.test(source)) throw new Error('sw.js is missing the CACHE_VERSION and PRECACHE block');
  return source.replace(BLOCK, () => block(built));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const built = collect();
  const current = readFileSync(SW, 'utf8');
  const next = render(current, built);
  if (process.argv.includes('--check')) {
    if (next !== current) {
      console.error('sw.js precache list is stale. Run: npm run build:sw');
      process.exit(1);
    }
    console.log(`sw.js is up to date (${built.version}, ${built.files.length} files)`);
  } else {
    if (next !== current) writeFileSync(SW, next);
    console.log(`${next === current ? 'unchanged' : 'updated'}: sw.js ${built.version}, ${built.files.length} files`);
  }
}