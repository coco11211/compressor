import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import archiver from 'archiver';
import unzipper from 'unzipper';
import * as tar from 'tar';
import * as pako from 'pako';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#0a0a0f',
    frame: false,
    titleBarStyle: 'hidden',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../react/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Window controls
ipcMain.on('window-minimize', () => {
  mainWindow?.minimize();
});

ipcMain.on('window-maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow?.maximize();
  }
});

ipcMain.on('window-close', () => {
  mainWindow?.close();
});

// File dialog
ipcMain.handle('select-files', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile', 'multiSelections'],
  });
  return result.filePaths;
});

ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
  });
  return result.filePaths[0];
});

ipcMain.handle('save-dialog', async (event, defaultName: string) => {
  const result = await dialog.showSaveDialog({
    defaultPath: defaultName,
  });
  return result.filePath;
});

// Get file info
ipcMain.handle('get-file-info', async (event, filePath: string) => {
  try {
    const stats = await fs.promises.stat(filePath);
    return {
      name: path.basename(filePath),
      path: filePath,
      size: stats.size,
      type: path.extname(filePath),
      modified: stats.mtime,
    };
  } catch (error) {
    console.error('Error getting file info:', error);
    throw error;
  }
});

// Compress files
ipcMain.handle('compress-files', async (event, options: {
  files: string[];
  outputPath: string;
  format: 'zip' | 'tar' | 'tar.gz' | 'gzip';
  level: number;
  password?: string;
}) => {
  const { files, outputPath, format, level, password } = options;

  try {
    if (format === 'zip') {
      return await compressZip(files, outputPath, level, password);
    } else if (format === 'tar') {
      return await compressTar(files, outputPath, false);
    } else if (format === 'tar.gz') {
      return await compressTar(files, outputPath, true);
    } else if (format === 'gzip') {
      return await compressGzip(files[0], outputPath, level);
    }
  } catch (error: any) {
    console.error('Compression error:', error);
    throw new Error(error.message || 'Compression failed');
  }
});

async function compressZip(files: string[], outputPath: string, level: number, password?: string): Promise<{ success: boolean; outputPath: string; size: number }> {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', {
      zlib: { level },
    });

    if (password) {
      // Note: archiver doesn't support password protection directly
      // For production, you'd need to use a library like node-7z or yazl with encryption
      console.warn('Password protection not fully implemented in this version');
    }

    output.on('close', () => {
      resolve({
        success: true,
        outputPath,
        size: archive.pointer(),
      });
    });

    archive.on('error', (err) => {
      reject(err);
    });

    archive.pipe(output);

    files.forEach((filePath) => {
      const stats = fs.statSync(filePath);
      if (stats.isDirectory()) {
        archive.directory(filePath, path.basename(filePath));
      } else {
        archive.file(filePath, { name: path.basename(filePath) });
      }
    });

    archive.finalize();
  });
}

async function compressTar(files: string[], outputPath: string, gzip: boolean): Promise<{ success: boolean; outputPath: string; size: number }> {
  const tarOptions: tar.CreateOptions = {
    gzip,
    file: outputPath,
  };

  await tar.create(tarOptions, files);

  const stats = await fs.promises.stat(outputPath);
  return {
    success: true,
    outputPath,
    size: stats.size,
  };
}

async function compressGzip(filePath: string, outputPath: string, level: number): Promise<{ success: boolean; outputPath: string; size: number }> {
  const input = await fs.promises.readFile(filePath);
  const compressed = pako.gzip(input, { level });
  await fs.promises.writeFile(outputPath, compressed);

  return {
    success: true,
    outputPath,
    size: compressed.length,
  };
}

// Decompress files
ipcMain.handle('decompress-file', async (event, options: {
  filePath: string;
  outputDir: string;
}) => {
  const { filePath, outputDir } = options;
  const ext = path.extname(filePath).toLowerCase();

  try {
    if (ext === '.zip') {
      return await decompressZip(filePath, outputDir);
    } else if (ext === '.gz' && filePath.endsWith('.tar.gz')) {
      return await decompressTarGz(filePath, outputDir);
    } else if (ext === '.tar') {
      return await decompressTar(filePath, outputDir);
    } else if (ext === '.gz') {
      return await decompressGzip(filePath, outputDir);
    } else {
      throw new Error('Unsupported format');
    }
  } catch (error: any) {
    console.error('Decompression error:', error);
    throw new Error(error.message || 'Decompression failed');
  }
});

async function decompressZip(filePath: string, outputDir: string): Promise<{ success: boolean; outputDir: string }> {
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(unzipper.Extract({ path: outputDir }))
      .on('close', () => {
        resolve({ success: true, outputDir });
      })
      .on('error', reject);
  });
}

async function decompressTar(filePath: string, outputDir: string): Promise<{ success: boolean; outputDir: string }> {
  await tar.extract({
    file: filePath,
    cwd: outputDir,
  });
  return { success: true, outputDir };
}

async function decompressTarGz(filePath: string, outputDir: string): Promise<{ success: boolean; outputDir: string }> {
  await tar.extract({
    file: filePath,
    cwd: outputDir,
    gzip: true,
  });
  return { success: true, outputDir };
}

async function decompressGzip(filePath: string, outputDir: string): Promise<{ success: boolean; outputDir: string }> {
  const input = await fs.promises.readFile(filePath);
  const decompressed = pako.ungzip(input);
  const outputName = path.basename(filePath, '.gz');
  const outputPath = path.join(outputDir, outputName);
  await fs.promises.writeFile(outputPath, decompressed);
  return { success: true, outputDir };
}

// List archive contents
ipcMain.handle('list-archive-contents', async (event, filePath: string) => {
  const ext = path.extname(filePath).toLowerCase();

  try {
    if (ext === '.zip') {
      return await listZipContents(filePath);
    } else if (ext === '.tar' || filePath.endsWith('.tar.gz')) {
      return await listTarContents(filePath);
    }
    return [];
  } catch (error) {
    console.error('Error listing archive contents:', error);
    return [];
  }
});

async function listZipContents(filePath: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const files: any[] = [];
    fs.createReadStream(filePath)
      .pipe(unzipper.Parse())
      .on('entry', (entry: any) => {
        files.push({
          name: entry.path,
          size: entry.vars.uncompressedSize,
          compressed: entry.vars.compressedSize,
          type: entry.type,
        });
        entry.autodrain();
      })
      .on('close', () => resolve(files))
      .on('error', reject);
  });
}

async function listTarContents(filePath: string): Promise<any[]> {
  const files: any[] = [];
  const isGzip = filePath.endsWith('.tar.gz') || filePath.endsWith('.tgz');

  await tar.list({
    file: filePath,
    gzip: isGzip,
    onentry: (entry) => {
      files.push({
        name: entry.path,
        size: entry.size,
        type: entry.type,
      });
    },
  });

  return files;
}
