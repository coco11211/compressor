import React from 'react';
import { FiMinus, FiMaximize2, FiX } from 'react-icons/fi';
import { HiOutlineArchiveBox } from 'react-icons/hi2';

export const TitleBar: React.FC = () => {
  const handleMinimize = () => {
    if (window.electron) {
      window.electron.minimizeWindow();
    }
  };

  const handleMaximize = () => {
    if (window.electron) {
      window.electron.maximizeWindow();
    }
  };

  const handleClose = () => {
    if (window.electron) {
      window.electron.closeWindow();
    }
  };

  return (
    <div className="h-12 bg-dark-surface border-b border-dark-border flex items-center justify-between px-4 select-none drag-region">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
          <HiOutlineArchiveBox className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm font-semibold text-gray-100">Compressor Pro</span>
      </div>

      <div className="flex items-center gap-2 no-drag">
        <button
          onClick={handleMinimize}
          className="w-8 h-8 rounded-lg hover:bg-dark-hover flex items-center justify-center transition-colors group"
          title="Minimize"
        >
          <FiMinus className="w-4 h-4 text-gray-400 group-hover:text-gray-100" />
        </button>
        <button
          onClick={handleMaximize}
          className="w-8 h-8 rounded-lg hover:bg-dark-hover flex items-center justify-center transition-colors group"
          title="Maximize"
        >
          <FiMaximize2 className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-100" />
        </button>
        <button
          onClick={handleClose}
          className="w-8 h-8 rounded-lg hover:bg-accent-danger flex items-center justify-center transition-colors group"
          title="Close"
        >
          <FiX className="w-4 h-4 text-gray-400 group-hover:text-white" />
        </button>
      </div>

      <style>{`
        .drag-region {
          -webkit-app-region: drag;
        }
        .no-drag {
          -webkit-app-region: no-drag;
        }
      `}</style>
    </div>
  );
};
