import React, { useState } from 'react';
import { TitleBar } from './components/TitleBar';
import { ModeSelector } from './components/ModeSelector';
import { DropZone } from './components/DropZone';
import { FileList } from './components/FileList';
import { CompressionSettings } from './components/CompressionSettings';
import { ProgressBar } from './components/ProgressBar';
import { ArchiveBrowser } from './components/ArchiveBrowser';
import { useAppStore } from './store';
import { FileItem } from './types';
import { getDefaultFileName } from './utils';
import {
  HiOutlineArchiveBoxArrowDown,
  HiOutlineArchiveBoxXMark,
  HiOutlineTrash,
} from 'react-icons/hi2';

function App() {
  const {
    mode,
    files,
    archiveContents,
    compressionFormat,
    compressionLevel,
    password,
    isProcessing,
    progress,
    currentArchivePath,
    addFiles,
    removeFile,
    clearFiles,
    setIsProcessing,
    setProgress,
    setArchiveContents,
    setCurrentArchivePath,
  } = useAppStore();

  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleFilesAdded = async (newFiles: FileItem[]) => {
    if (mode === 'browse') {
      // For browse mode, load the archive contents
      if (newFiles.length > 0 && window.electron) {
        try {
          setIsProcessing(true);
          setProgress(50);
          setStatusMessage('Reading archive...');

          const contents = await window.electron.listArchiveContents(newFiles[0].path);
          setArchiveContents(contents);
          setCurrentArchivePath(newFiles[0].path);

          setProgress(100);
          setTimeout(() => {
            setIsProcessing(false);
            setProgress(0);
          }, 1000);
        } catch (error) {
          console.error('Error reading archive:', error);
          setIsProcessing(false);
          setProgress(0);
          alert('Failed to read archive. Please ensure it is a valid archive file.');
        }
      }
    } else {
      addFiles(newFiles);
    }
  };

  const handleCompress = async () => {
    if (files.length === 0 || !window.electron) return;

    try {
      setIsProcessing(true);
      setProgress(10);
      setStatusMessage('Preparing files...');

      const filePaths = files.map((f) => f.path);
      const defaultName = getDefaultFileName(filePaths, compressionFormat);

      const outputPath = await window.electron.saveDialog(defaultName);
      if (!outputPath) {
        setIsProcessing(false);
        setProgress(0);
        return;
      }

      setProgress(30);
      setStatusMessage('Compressing...');

      const result = await window.electron.compressFiles({
        files: filePaths,
        outputPath,
        format: compressionFormat,
        level: compressionLevel,
        password: password || undefined,
      });

      setProgress(90);
      setStatusMessage('Finalizing...');

      setTimeout(() => {
        setProgress(100);
        setStatusMessage('Compression complete!');

        setTimeout(() => {
          setIsProcessing(false);
          setProgress(0);
          clearFiles();
          setStatusMessage('');
        }, 2000);
      }, 500);

      console.log('Compression successful:', result);
    } catch (error: any) {
      console.error('Compression failed:', error);
      setIsProcessing(false);
      setProgress(0);
      setStatusMessage('');
      alert(`Compression failed: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDecompress = async () => {
    if (files.length === 0 || !window.electron) return;

    try {
      setIsProcessing(true);
      setProgress(10);
      setStatusMessage('Preparing extraction...');

      const outputDir = await window.electron.selectFolder();
      if (!outputDir) {
        setIsProcessing(false);
        setProgress(0);
        return;
      }

      setProgress(30);
      setStatusMessage('Extracting files...');

      const result = await window.electron.decompressFile({
        filePath: files[0].path,
        outputDir,
      });

      setProgress(90);
      setStatusMessage('Finalizing...');

      setTimeout(() => {
        setProgress(100);
        setStatusMessage('Extraction complete!');

        setTimeout(() => {
          setIsProcessing(false);
          setProgress(0);
          clearFiles();
          setStatusMessage('');
        }, 2000);
      }, 500);

      console.log('Extraction successful:', result);
    } catch (error: any) {
      console.error('Extraction failed:', error);
      setIsProcessing(false);
      setProgress(0);
      setStatusMessage('');
      alert(`Extraction failed: ${error.message || 'Unknown error'}`);
    }
  };

  const handleExtractFromBrowse = async () => {
    if (!currentArchivePath || !window.electron) return;

    try {
      setIsProcessing(true);
      setProgress(10);
      setStatusMessage('Preparing extraction...');

      const outputDir = await window.electron.selectFolder();
      if (!outputDir) {
        setIsProcessing(false);
        setProgress(0);
        return;
      }

      setProgress(30);
      setStatusMessage('Extracting files...');

      const result = await window.electron.decompressFile({
        filePath: currentArchivePath,
        outputDir,
      });

      setProgress(90);
      setStatusMessage('Finalizing...');

      setTimeout(() => {
        setProgress(100);
        setStatusMessage('Extraction complete!');

        setTimeout(() => {
          setIsProcessing(false);
          setProgress(0);
          setStatusMessage('');
        }, 2000);
      }, 500);

      console.log('Extraction successful:', result);
    } catch (error: any) {
      console.error('Extraction failed:', error);
      setIsProcessing(false);
      setProgress(0);
      setStatusMessage('');
      alert(`Extraction failed: ${error.message || 'Unknown error'}`);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-dark-bg overflow-hidden">
      <TitleBar />

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary bg-clip-text text-transparent animate-gradient">
              Compressor Pro
            </h1>
            <p className="text-gray-400">Compress, extract, and browse archives with ease</p>
          </div>

          {/* Mode Selector */}
          <div className="flex justify-center animate-fade-in" style={{ animationDelay: '100ms' }}>
            <ModeSelector />
          </div>

          {/* Main Content */}
          {mode === 'browse' ? (
            <>
              {archiveContents.length === 0 ? (
                <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <DropZone onFilesAdded={handleFilesAdded} />
                </div>
              ) : (
                <>
                  <ArchiveBrowser
                    entries={archiveContents}
                    archiveName={currentArchivePath?.split(/[/\\]/).pop() || 'Archive'}
                  />

                  <div className="flex gap-4">
                    <button
                      onClick={handleExtractFromBrowse}
                      disabled={isProcessing}
                      className="btn-primary flex-1 flex items-center justify-center gap-2"
                    >
                      <HiOutlineArchiveBoxXMark className="w-5 h-5" />
                      <span>Extract All</span>
                    </button>

                    <button
                      onClick={() => {
                        setArchiveContents([]);
                        setCurrentArchivePath(null);
                      }}
                      disabled={isProcessing}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                      <span>Clear</span>
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              {files.length === 0 ? (
                <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <DropZone onFilesAdded={handleFilesAdded} />
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <FileList files={files} onRemove={removeFile} />

                    {isProcessing && <ProgressBar progress={progress} isProcessing={isProcessing} message={statusMessage} />}

                    {!isProcessing && (
                      <div className="flex gap-4">
                        {mode === 'compress' ? (
                          <button
                            onClick={handleCompress}
                            className="btn-primary flex-1 flex items-center justify-center gap-2"
                          >
                            <HiOutlineArchiveBoxArrowDown className="w-5 h-5" />
                            <span>Compress Files</span>
                          </button>
                        ) : (
                          <button
                            onClick={handleDecompress}
                            className="btn-primary flex-1 flex items-center justify-center gap-2"
                          >
                            <HiOutlineArchiveBoxXMark className="w-5 h-5" />
                            <span>Extract Files</span>
                          </button>
                        )}

                        <button
                          onClick={clearFiles}
                          className="btn-secondary flex items-center gap-2"
                        >
                          <HiOutlineTrash className="w-5 h-5" />
                          <span>Clear</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {mode === 'compress' && (
                    <div>
                      <CompressionSettings />
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
            <p>Drop files anywhere or use the browse button</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
