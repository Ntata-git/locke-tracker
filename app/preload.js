// Puente mínimo: guardar el autoguardado y leer (solo lectura) el archivo de guardado del emulador
const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('lockeNative', {
  autosave: (text, name) => ipcRenderer.send('autosave', String(text).slice(0, 5000000), String(name || '').slice(0, 90)),
  pickSave: () => ipcRenderer.invoke('pick-save'),
  readSave: p => ipcRenderer.invoke('read-save', String(p || '')),
  pathOf: f => { try { return webUtils.getPathForFile(f); } catch (e) { return ''; } }
});
