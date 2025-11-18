import { create } from 'zustand';
import { FileItem, AppMode, CompressionFormat, ArchiveEntry } from './types';

interface AppState {
  mode: AppMode;
  files: FileItem[];
  archiveContents: ArchiveEntry[];
  compressionFormat: CompressionFormat;
  compressionLevel: number;
  password: string;
  isProcessing: boolean;
  progress: number;
  currentArchivePath: string | null;

  setMode: (mode: AppMode) => void;
  addFiles: (files: FileItem[]) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  setCompressionFormat: (format: CompressionFormat) => void;
  setCompressionLevel: (level: number) => void;
  setPassword: (password: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  setProgress: (progress: number) => void;
  setArchiveContents: (contents: ArchiveEntry[]) => void;
  setCurrentArchivePath: (path: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  mode: 'compress',
  files: [],
  archiveContents: [],
  compressionFormat: 'zip',
  compressionLevel: 6,
  password: '',
  isProcessing: false,
  progress: 0,
  currentArchivePath: null,

  setMode: (mode) => set({ mode, files: [], archiveContents: [], currentArchivePath: null }),
  addFiles: (files) => set((state) => ({ files: [...state.files, ...files] })),
  removeFile: (id) => set((state) => ({ files: state.files.filter((f) => f.id !== id) })),
  clearFiles: () => set({ files: [] }),
  setCompressionFormat: (compressionFormat) => set({ compressionFormat }),
  setCompressionLevel: (compressionLevel) => set({ compressionLevel }),
  setPassword: (password) => set({ password }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  setProgress: (progress) => set({ progress }),
  setArchiveContents: (archiveContents) => set({ archiveContents }),
  setCurrentArchivePath: (currentArchivePath) => set({ currentArchivePath }),
}));
