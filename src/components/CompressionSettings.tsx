import React from 'react';
import { HiOutlineCog6Tooth } from 'react-icons/hi2';
import { useAppStore } from '../store';
import { CompressionFormat } from '../types';

export const CompressionSettings: React.FC = () => {
  const { compressionFormat, compressionLevel, password, setCompressionFormat, setCompressionLevel, setPassword } =
    useAppStore();

  const formats: { value: CompressionFormat; label: string; description: string }[] = [
    { value: 'zip', label: 'ZIP', description: 'Universal format, good compatibility' },
    { value: 'tar', label: 'TAR', description: 'Archive without compression' },
    { value: 'tar.gz', label: 'TAR.GZ', description: 'Compressed TAR, best compression' },
    { value: 'gzip', label: 'GZIP', description: 'Single file compression' },
  ];

  return (
    <div className="glass-panel p-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center gap-2 mb-6">
        <HiOutlineCog6Tooth className="w-5 h-5 text-accent-primary" />
        <h3 className="text-lg font-semibold text-gray-100">Compression Settings</h3>
      </div>

      <div className="space-y-6">
        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">Format</label>
          <div className="grid grid-cols-2 gap-3">
            {formats.map((format) => (
              <button
                key={format.value}
                onClick={() => setCompressionFormat(format.value)}
                className={`
                  p-4 rounded-xl border-2 transition-all duration-200 text-left
                  ${
                    compressionFormat === format.value
                      ? 'border-accent-primary bg-accent-primary/10'
                      : 'border-dark-border bg-dark-elevated hover:border-accent-primary/50'
                  }
                `}
              >
                <div className="font-semibold text-gray-100 mb-1">{format.label}</div>
                <div className="text-xs text-gray-400">{format.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Compression Level */}
        {compressionFormat !== 'tar' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-gray-300">Compression Level</label>
              <span className="text-sm font-semibold text-accent-primary">{compressionLevel}</span>
            </div>
            <input
              type="range"
              min="1"
              max="9"
              value={compressionLevel}
              onChange={(e) => setCompressionLevel(Number(e.target.value))}
              className="w-full h-2 bg-dark-elevated rounded-lg appearance-none cursor-pointer accent-accent-primary"
              style={{
                background: `linear-gradient(to right, rgb(99 102 241) 0%, rgb(99 102 241) ${
                  ((compressionLevel - 1) / 8) * 100
                }%, rgb(28 28 36) ${((compressionLevel - 1) / 8) * 100}%, rgb(28 28 36) 100%)`,
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>Faster</span>
              <span>Better</span>
            </div>
          </div>
        )}

        {/* Password Protection */}
        {compressionFormat === 'zip' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Password Protection <span className="text-gray-500">(Optional)</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password..."
              className="input-field"
            />
            <p className="text-xs text-gray-500 mt-2">Leave empty for no password protection</p>
          </div>
        )}
      </div>
    </div>
  );
};
