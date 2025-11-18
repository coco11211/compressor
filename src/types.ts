export interface FileItem {
  id: string;
  name: string;
  path: string;
  size: number;
  type: string;
  modified?: Date;
}

export interface ArchiveEntry {
  name: string;
  size: number;
  compressed?: number;
  type: string;
}

export type CompressionFormat = 'zip' | 'tar' | 'tar.gz' | 'gzip';

export type AppMode = 'compress' | 'decompress' | 'browse';

export interface CompressionOptions {
  format: CompressionFormat;
  level: number;
  password?: string;
}

export interface ElectronAPI {
  minimizeWindow: () => void;
  maximizeWindow: () => void;
  closeWindow: () => void;
  selectFiles: () => Promise<string[]>;
  selectFolder: () => Promise<string>;
  saveDialog: (defaultName: string) => Promise<string | undefined>;
  getFileInfo: (filePath: string) => Promise<FileItem>;
  compressFiles: (options: {
    files: string[];
    outputPath: string;
    format: CompressionFormat;
    level: number;
    password?: string;
  }) => Promise<{ success: boolean; outputPath: string; size: number }>;
  decompressFile: (options: {
    filePath: string;
    outputDir: string;
  }) => Promise<{ success: boolean; outputDir: string }>;
  listArchiveContents: (filePath: string) => Promise<ArchiveEntry[]>;
}

declare global {
  interface Window {
    electron: ElectronAPI;
  }
}
