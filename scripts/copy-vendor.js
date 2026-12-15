// Menyalin Three.js dari node_modules ke src/vendor/three agar aplikasi
// berjalan offline dan dapat di-import dengan path relatif (tanpa CDN).
const fs = require('node:fs');
const path = require('node:path');

const srcDir = path.join(__dirname, '..', 'node_modules', 'three', 'build');
const dstDir = path.join(__dirname, '..', 'src', 'vendor', 'three');

if (!fs.existsSync(srcDir)) {
  console.warn('[vendor] three belum terpasang. Jalankan: npm install');
  process.exit(0);
}
fs.mkdirSync(dstDir, { recursive: true });
for (const f of fs.readdirSync(srcDir)) {
  if (f.endsWith('.js')) {
    fs.copyFileSync(path.join(srcDir, f), path.join(dstDir, f));
  }
}
const lic = path.join(__dirname, '..', 'node_modules', 'three', 'LICENSE');
if (fs.existsSync(lic)) fs.copyFileSync(lic, path.join(dstDir, 'LICENSE'));
console.log('[vendor] Three.js disalin ke src/vendor/three');
