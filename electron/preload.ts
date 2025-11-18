import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  // Window controls
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  maximizeWindow: () => ipcRenderer.send('window-maximize'),
  closeWindow: () => ipcRenderer.send('window-close'),

  // File dialogs
  selectFiles: () => ipcRenderer.invoke('select-files'),
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  saveDialog: (defaultName: string) => ipcRenderer.invoke('save-dialog', defaultName),

  // File operations
  getFileInfo: (filePath: string) => ipcRenderer.invoke('get-file-info', filePath),
  compressFiles: (options: any) => ipcRenderer.invoke('compress-files', options),
  decompressFile: (options: any) => ipcRenderer.invoke('decompress-file', options),
  listArchiveContents: (filePath: string) => ipcRenderer.invoke('list-archive-contents', filePath),
});
