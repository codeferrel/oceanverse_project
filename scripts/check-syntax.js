// Pemeriksaan sintaks cepat seluruh file JavaScript proyek (tanpa dependensi).
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'vendor', 'release', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.js')) files.push(p);
  }
})(root);

let failed = 0;
for (const f of files) {
  const isModule = f.includes(path.join('src', 'js'));
  try {
    if (isModule) {
      execFileSync(process.execPath, ['--input-type=module', '--check'], { input: fs.readFileSync(f) });
    } else {
      execFileSync(process.execPath, ['--check', f]);
    }
    console.log('OK   ', path.relative(root, f));
  } catch (e) {
    failed++;
    console.error('GAGAL', path.relative(root, f), '\n', e.stderr?.toString());
  }
}
process.exit(failed ? 1 : 0);
