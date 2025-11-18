import React from 'react';
import { HiOutlineDocument, HiOutlineFolder } from 'react-icons/hi2';
import { ArchiveEntry } from '../types';
import { formatBytes } from '../utils';

interface ArchiveBrowserProps {
  entries: ArchiveEntry[];
  archiveName: string;
}

export const ArchiveBrowser: React.FC<ArchiveBrowserProps> = ({ entries, archiveName }) => {
  if (entries.length === 0) return null;

  const totalSize = entries.reduce((sum, entry) => sum + entry.size, 0);
  const totalCompressed = entries.reduce((sum, entry) => sum + (entry.compressed || entry.size), 0);
  const compressionRatio = totalSize > 0 ? ((1 - totalCompressed / totalSize) * 100).toFixed(1) : '0';

  return (
    <div className="glass-panel p-6 animate-slide-up">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-100 mb-2">{archiveName}</h3>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-gray-400">Files: </span>
            <span className="text-accent-primary font-medium">{entries.length}</span>
          </div>
          <div>
            <span className="text-gray-400">Original: </span>
            <span className="text-accent-primary font-medium">{formatBytes(totalSize)}</span>
          </div>
          {totalCompressed !== totalSize && (
            <>
              <div>
                <span className="text-gray-400">Compressed: </span>
                <span className="text-accent-success font-medium">{formatBytes(totalCompressed)}</span>
              </div>
              <div>
                <span className="text-gray-400">Saved: </span>
                <span className="text-accent-success font-medium">{compressionRatio}%</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
        {entries.map((entry, index) => {
          const isFolder = entry.type === 'Directory' || entry.name.endsWith('/');

          return (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-dark-elevated rounded-xl hover:bg-dark-hover transition-all duration-200 animate-fade-in"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isFolder
                    ? 'bg-accent-warning/20'
                    : 'bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20'
                }`}
              >
                {isFolder ? (
                  <HiOutlineFolder className="w-5 h-5 text-accent-warning" />
                ) : (
                  <HiOutlineDocument className="w-5 h-5 text-accent-primary" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-100 truncate">{entry.name}</p>
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>{formatBytes(entry.size)}</span>
                  {entry.compressed && entry.compressed !== entry.size && (
                    <span className="text-accent-success">
                      → {formatBytes(entry.compressed)} (
                      {((1 - entry.compressed / entry.size) * 100).toFixed(0)}% saved)
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
