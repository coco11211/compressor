import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { HiOutlineCloudArrowUp, HiOutlineFolderPlus } from 'react-icons/hi2';
import { useAppStore } from '../store';
import { FileItem } from '../types';

interface DropZoneProps {
  onFilesAdded: (files: FileItem[]) => void;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFilesAdded }) => {
  const { mode } = useAppStore();
  const [isHovering, setIsHovering] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const fileItems: FileItem[] = acceptedFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        path: (file as any).path || file.name,
        size: file.size,
        type: file.type || file.name.split('.').pop() || '',
        modified: new Date(file.lastModified),
      }));

      onFilesAdded(fileItems);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: false,
  });

  const handleBrowseClick = async () => {
    if (!window.electron) return;

    try {
      const filePaths = await window.electron.selectFiles();
      if (filePaths && filePaths.length > 0) {
        const fileItems: FileItem[] = await Promise.all(
          filePaths.map(async (path) => {
            const info = await window.electron.getFileInfo(path);
            return {
              ...info,
              id: Math.random().toString(36).substr(2, 9),
            };
          })
        );
        onFilesAdded(fileItems);
      }
    } catch (error) {
      console.error('Error selecting files:', error);
    }
  };

  return (
    <div
      {...getRootProps()}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`
        relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
        transition-all duration-300 overflow-hidden
        ${
          isDragActive || isHovering
            ? 'border-accent-primary bg-accent-primary/5 scale-[1.02]'
            : 'border-dark-border bg-dark-elevated/50 hover:border-accent-primary/50'
        }
      `}
    >
      <input {...getInputProps()} />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div
          className={`
          w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300
          ${
            isDragActive || isHovering
              ? 'bg-gradient-to-br from-accent-primary to-accent-secondary scale-110 shadow-lg shadow-accent-primary/30'
              : 'bg-dark-surface'
          }
        `}
        >
          <HiOutlineCloudArrowUp
            className={`w-10 h-10 transition-all duration-300 ${
              isDragActive || isHovering ? 'text-white scale-110' : 'text-gray-400'
            }`}
          />
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-100 mb-2">
            {isDragActive ? 'Drop files here' : `Drop files to ${mode === 'compress' ? 'compress' : 'extract'}`}
          </h3>
          <p className="text-gray-400 mb-4">
            or click to browse
            {mode === 'compress' && ' (supports multiple files and folders)'}
          </p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleBrowseClick();
            }}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <HiOutlineFolderPlus className="w-5 h-5" />
            <span>Browse Files</span>
          </button>
        </div>
      </div>

      {/* Animated background gradient */}
      {(isDragActive || isHovering) && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-accent-secondary/10 to-accent-primary/10 animate-gradient" />
      )}
    </div>
  );
};
