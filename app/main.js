const { app, BrowserWindow, dialog, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Modos de arranque, de más fluido a más compatible. Si algo falla, se sube un nivel y se reinicia solo:
//   0 = normal (con tarjeta gráfica)
//   1 = modo seguro: sin tarjeta gráfica
//   2 = modo compatible: sin tarjeta gráfica y sin el aislamiento extra de Windows/antivirus
//       (arregla ventanas que se caen en algunos PCs con antivirus o drivers que se inyectan)
const SAFE_FLAG = path.join(app.getPath('userData'), 'modo-seguro-gpu');
let LEVEL = 0;
try { if (fs.existsSync(SAFE_FLAG)) LEVEL = Math.max(1, Math.min(2, parseInt(fs.readFileSync(SAFE_FLAG, 'utf8')) || 1)); } catch (e) { LEVEL = 1; }
if (process.argv.includes('--modo-seguro')) LEVEL = Math.max(LEVEL, 1);
if (process.argv.includes('--modo-compatible')) LEVEL = 2;
const SAFE_MODE = LEVEL >= 1;
if (LEVEL >= 1) {
  app.disableHardwareAcceleration();
  app.commandLine.appendSwitch('disable-gpu');
  app.commandLine.appendSwitch('disable-gpu-compositing');
}
if (LEVEL >= 2) {
  app.commandLine.appendSwitch('no-sandbox');
  app.commandLine.appendSwitch('disable-features', 'RendererCodeIntegrity,CalculateNativeWinOcclusion');
}
function enterSafeMode(reason) {
  if (LEVEL >= 2) return false;
  const next = LEVEL + 1;
  try { fs.mkdirSync(path.dirname(SAFE_FLAG), { recursive: true }); fs.writeFileSync(SAFE_FLAG, String(next)); } catch (e) {}
  logError('Fallo (' + reason + '): reiniciando en ' + (next === 1 ? 'modo seguro (sin GPU)' : 'modo compatible'));
  app.relaunch(); app.exit(0); return true;
}
app.on('child-process-gone', (e, d) => { logError('proceso ' + d.type + ' terminó: ' + d.reason + ' (código ' + d.exitCode + ')'); if (d.type === 'GPU' && d.reason !== 'clean-exit') enterSafeMode('gpu:' + d.reason); });

function logError(msg) {
  try { fs.appendFileSync(path.join(app.getPath('userData'), 'errores.log'), new Date().toISOString() + '  ' + msg + '\n'); } catch (e) {}
}
process.on('uncaughtException', e => logError('main: ' + (e && e.stack || e)));
app.whenReady().then(() => {
  const os = require('os');
  logError(`inicio v${app.getVersion()} · nivel ${LEVEL} · Windows ${os.release()} · ${os.arch()} · RAM ${Math.round(os.totalmem() / 1073741824)} GB · Electron ${process.versions.electron}`);
  app.getGPUInfo('basic').then(g => logError('GPU: ' + ((g.gpuDevice || []).map(d => (d.vendorId || 0).toString(16) + ':' + (d.deviceId || 0).toString(16) + ' ' + (d.driverVersion || '')).join(' | ') || 'sin datos'))).catch(() => {});
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 880, minWidth: 380, minHeight: 600,
    title: 'Locke Tracker', backgroundColor: '#12131f', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false, preload: path.join(__dirname, 'preload.js') }
  });
  win.removeMenu();
  win.loadFile(path.join(__dirname, 'index.html'));
  const paintTimer = setTimeout(() => { if (!SAFE_MODE) enterSafeMode('sin-pintar'); }, 12000);
  win.webContents.once('did-finish-load', () => clearTimeout(paintTimer));

  // Si la página falla o se cuelga, avisar en vez de quedarse en gris
  const showError = (title, detail) => {
    logError(title + ': ' + detail);
    const r = dialog.showMessageBoxSync(win, { type: 'error', buttons: ['Reintentar', 'Cerrar'], defaultId: 0, title: 'Locke Tracker',
      message: title, detail: detail + '\n\nSe guardó un registro en: ' + path.join(app.getPath('userData'), 'errores.log') });
    if (r === 0) win.loadFile(path.join(__dirname, 'index.html')); else app.quit();
  };
  win.webContents.on('did-fail-load', (e, code, desc) => { if (code !== -3) showError('No se pudo cargar la app', desc + ' (' + code + ')'); });
  win.webContents.on('render-process-gone', (e, d) => { logError('render-process-gone: ' + d.reason + ' (código ' + d.exitCode + ')'); if (!enterSafeMode('render:' + d.reason + ':' + d.exitCode)) showError('La ventana dejó de responder', 'Motivo: ' + d.reason + ' (código ' + d.exitCode + ')'); });
  win.webContents.on('console-message', (e, level, message) => { if (level >= 3) logError('página: ' + message); });
  // F12 abre las herramientas de desarrollo (para diagnosticar)
  win.webContents.on('before-input-event', (e, input) => { if (input.type === 'keyDown' && input.key === 'F12') win.webContents.toggleDevTools(); });

  // Los enlaces externos se abren en el navegador
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); if (/^https?:\/\//.test(url)) shell.openExternal(url); }
  });

  // Aviso al cerrar con cambios sin guardar
  win.webContents.on('will-prevent-unload', (e) => {
    const r = dialog.showMessageBoxSync(win, {
      type: 'warning', buttons: ['Salir sin guardar', 'Cancelar'], defaultId: 1, cancelId: 1,
      title: 'Cambios sin guardar',
      message: 'Tienes cambios sin guardar en tu partida.',
      detail: 'Si sales ahora los perderás. Pulsa Cancelar y usa 💾 Guardar para descargar tu partida.'
    });
    if (r === 0) e.preventDefault();   // permitir cerrar
  });

  // Guardar: proponer la carpeta Documentos
  win.webContents.session.on('will-download', (e, item) => {
    item.setSaveDialogOptions({
      title: 'Guardar',
      defaultPath: path.join(app.getPath('documents'), item.getFilename()),
      filters: /\.png$/i.test(item.getFilename()) ? [{ name: 'Imagen PNG', extensions: ['png'] }] : [{ name: 'Partida (.txt)', extensions: ['txt'] }]
    });
  });
}

// Vincular con el juego: elegir y leer (solo lectura) el archivo de guardado del emulador
ipcMain.handle('pick-save', async e => {
  const win = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showOpenDialog(win, { title: 'Elige el archivo de guardado del juego (main o .sav)', properties: ['openFile', 'showHiddenFiles'] });
  return r.canceled || !r.filePaths.length ? null : r.filePaths[0];
});
ipcMain.handle('read-save', async (e, p) => {
  const st = fs.statSync(p);
  if (!st.isFile() || st.size > 8 * 1024 * 1024) throw new Error('archivo no válido');
  return { mtime: Math.round(st.mtimeMs), b64: fs.readFileSync(p).toString('base64') };
});

// Copia del autoguardado en Documentos\Locke Tracker\autoguardado.txt (por si se borra el almacenamiento de la app)
let autoTimer = null, autoText = null, autoName = '';
const safeName = n => String(n || '').replace(/[^\p{L}\p{N}._\- ()]/gu, '').slice(0, 80).trim();
ipcMain.on('autosave', (e, text, name) => {
  autoText = text; autoName = safeName(name); clearTimeout(autoTimer);
  autoTimer = setTimeout(() => {
    try {
      const dir = path.join(app.getPath('documents'), 'Locke Tracker');
      fs.mkdirSync(dir, { recursive: true });
      const main = path.join(dir, 'autoguardado.txt'), stamp = path.join(dir, '.ultima-copia');
      let last = 0; try { last = +fs.readFileSync(stamp, 'utf8') || 0; } catch (e) {}
      if (fs.existsSync(main) && Date.now() - last > 600000) {
        for (let i = 4; i >= 1; i--) { try { fs.renameSync(path.join(dir, `autoguardado-${i}.txt`), path.join(dir, `autoguardado-${i + 1}.txt`)); } catch (e) {} }
        try { fs.copyFileSync(main, path.join(dir, 'autoguardado-1.txt')); fs.writeFileSync(stamp, String(Date.now())); } catch (e) {}
      }
      fs.writeFileSync(main, autoText, 'utf8');
      if (autoName) { const pd = path.join(dir, 'partidas'); fs.mkdirSync(pd, { recursive: true }); fs.writeFileSync(path.join(pd, autoName), autoText, 'utf8'); }
    } catch (err) { logError('autoguardado: ' + err.message); }
  }, 1500);
});

app.on('before-quit', () => {
  if (autoTimer && autoText) { clearTimeout(autoTimer); try { const dir = path.join(app.getPath('documents'), 'Locke Tracker'); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'autoguardado.txt'), autoText, 'utf8'); } catch (e) {} }
});
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
