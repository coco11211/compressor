import React from 'react';
import { HiOutlineXMark, HiOutlineDocument } from 'react-icons/hi2';
import { FileItem } from '../types';
import { formatBytes } from '../utils';

interface FileListProps {
  files: FileItem[];
  onRemove: (id: string) => void;
}

export const FileList: React.FC<FileListProps> = ({ files, onRemove }) => {
  if (files.length === 0) return null;

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="glass-panel p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-100">
          Selected Files ({files.length})
        </h3>
        <div className="text-sm text-gray-400">
          Total: <span className="text-accent-primary font-medium">{formatBytes(totalSize)}</span>
        </div>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
        {files.map((file, index) => (
          <div
            key={file.id}
            className="group flex items-center gap-3 p-3 bg-dark-elevated rounded-xl hover:bg-dark-hover transition-all duration-200 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center flex-shrink-0">
              <HiOutlineDocument className="w-5 h-5 text-accent-primary" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-100 truncate">{file.name}</p>
              <p className="text-xs text-gray-400">{formatBytes(file.size)}</p>
            </div>

            <button
              onClick={() => onRemove(file.id)}
              className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-accent-danger/20 transition-all duration-200"
              title="Remove file"
            >
              <HiOutlineXMark className="w-4 h-4 text-accent-danger" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
