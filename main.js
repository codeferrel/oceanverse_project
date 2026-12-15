// =====================================================================
// OceanVerse - Electron Main Process
// Lapisan: Presentation host + keamanan (R6)
// - contextIsolation: true, sandbox: true, nodeIntegration: false
// - Halaman dimuat lewat protokol khusus app:// (bukan file://)
// - CSP ketat dikirim sebagai header HTTP + meta tag di index.html
// - Navigasi keluar & window.open diblokir, permission (kamera/mic) ditolak
// =====================================================================
const { app, BrowserWindow, ipcMain, protocol, net, session, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const isDev = process.argv.includes('--dev');
const SRC_DIR = path.join(__dirname, 'src');

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
    "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'"
].join('; ');

// Protokol app:// harus didaftarkan sebelum app ready
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }
]);

function registerAppProtocol() {
  protocol.handle('app', async (request) => {
    const url = new URL(request.url);
    // app://oceanverse/<path>
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/' || rel === '') rel = '/index.html';
    const filePath = path.normalize(path.join(SRC_DIR, rel));
    // Cegah path traversal keluar dari folder src
    if (!filePath.startsWith(SRC_DIR + path.sep)) {
      return new Response('Forbidden', { status: 403 });
    }
    const res = await net.fetch(pathToFileURL(filePath).toString());
    const headers = new Headers(res.headers);
    headers.set('Content-Security-Policy', CSP);
    headers.set('X-Content-Type-Options', 'nosniff');
    return new Response(res.body, { status: res.status, headers });
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 680,
    title: 'OceanVerse',
    backgroundColor: '#031726',
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
      allowRunningInsecureContent: false,
      spellcheck: false,
      devTools: isDev
    }
  });

  win.once('ready-to-show', () => win.show());
  win.loadURL('app://oceanverse/index.html');
  if (isDev) win.webContents.openDevTools({ mode: 'detach' });

  // Blokir navigasi ke luar aplikasi
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('app://oceanverse/')) e.preventDefault();
  });
  // Blokir jendela baru; link https dibuka di browser bawaan
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  registerAppProtocol();

  // Tolak semua permission (kamera, mikrofon, lokasi, notifikasi).
  // Kamera hanya akan dibuka nanti untuk fitur AR (opsional, M4) dengan izin eksplisit.
  session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);

  // IPC minimal & tervalidasi
  ipcMain.handle('app:quit', () => app.quit());

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Larang webview & attach berbahaya
app.on('web-contents-created', (_e, contents) => {
  contents.on('will-attach-webview', (e) => e.preventDefault());
});
