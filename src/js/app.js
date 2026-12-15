// =====================================================================
// OceanVerse - Interaction Layer (Prototype Milestone 3)
// Satu alur inti:
//   Menu Utama -> Eksplorasi Laut -> Zona Reef -> lingkungan bawah laut dengan ikan
//   -> klik ikan -> panel informasi (nama + deskripsi singkat)
// =====================================================================
import { fishById } from './data/biota.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const state = { screen: 'home', explorer: null, loading: null };

// ------------------------------------------------------------------ pindah layar
async function go(screen) {
  if (screen === state.screen) return;
  const from = $(`#screen-${state.screen}`);
  const to = $(`#screen-${screen}`);
  from.classList.remove('active');
  from.hidden = true;
  if (state.screen === 'explorer') state.explorer?.stop();   // hentikan animasi saat keluar Reef

  state.screen = screen;
  to.hidden = false;
  void to.offsetWidth;          // reflow agar transisi fade berjalan
  to.classList.add('active');
  if (screen === 'explorer') await enterExplorer();
  to.querySelector('.btn-back, .btn-primary')?.focus({ preventScroll: true });
}

// ------------------------------------------------------------------ eksplorasi Reef
// Three.js dimuat saat layar Eksplorasi pertama kali dibuka
async function ensureExplorer() {
  if (state.explorer) return state.explorer;
  if (state.loading) return state.loading;
  state.loading = (async () => {
    try {
      const { ReefExplorer } = await import('./engine/explorer3d.js');
      state.explorer = new ReefExplorer($('#viewport'), { onSelect: showInfo });
      return state.explorer;
    } catch (err) {
      console.error(err);
      const msg = $('#viewport-msg');
      msg.textContent = 'Mesin 3D belum siap. Jalankan "npm install" (menyalin Three.js ke src/vendor/three), lalu "npm start".';
      msg.hidden = false;
      return null;
    }
  })();
  return state.loading;
}

async function enterExplorer() {
  const ex = await ensureExplorer();
  if (!ex) return;
  ex.resize();
  ex.start();
}

// ------------------------------------------------------------------ panel informasi ikan
function showInfo(id) {
  const fish = fishById(id);
  if (!fish) return;
  $('#info-name').textContent = fish.name;
  $('#info-latin').textContent = fish.latin;
  $('#info-desc').textContent = fish.description;
  $('#info-panel').hidden = false;
}

function hideInfo() {
  $('#info-panel').hidden = true;
  state.explorer?.select(null);
}

// ------------------------------------------------------------------ tombol & keyboard
$$('[data-go]').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.go === 'home') hideInfo();
  go(b.dataset.go);
}));

$$('[data-action="quit"]').forEach((b) => b.addEventListener('click', () => {
  if (window.oceanverse?.quit) window.oceanverse.quit();   // Electron (lewat preload)
  else window.close();
}));

$('#btn-close-info').addEventListener('click', hideInfo);

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('#info-panel').hidden) hideInfo();                // Esc pertama: tutup panel
  else if (state.screen !== 'home') go('home');           // Esc berikutnya: kembali ke menu
});
