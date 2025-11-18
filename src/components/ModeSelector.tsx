import React from 'react';
import { HiOutlineArchiveBoxArrowDown, HiOutlineArchiveBoxXMark, HiOutlineFolderOpen } from 'react-icons/hi2';
import { useAppStore } from '../store';
import { AppMode } from '../types';

export const ModeSelector: React.FC = () => {
  const { mode, setMode } = useAppStore();

  const modes: { id: AppMode; label: string; icon: React.ReactNode }[] = [
    {
      id: 'compress',
      label: 'Compress',
      icon: <HiOutlineArchiveBoxArrowDown className="w-5 h-5" />,
    },
    {
      id: 'decompress',
      label: 'Extract',
      icon: <HiOutlineArchiveBoxXMark className="w-5 h-5" />,
    },
    {
      id: 'browse',
      label: 'Browse',
      icon: <HiOutlineFolderOpen className="w-5 h-5" />,
    },
  ];

  return (
    <div className="flex gap-3 p-1 bg-dark-elevated rounded-xl">
      {modes.map((m) => (
        <button
          key={m.id}
          onClick={() => setMode(m.id)}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200
            ${
              mode === m.id
                ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30'
                : 'text-gray-400 hover:text-gray-100 hover:bg-dark-hover'
            }
          `}
        >
          {m.icon}
          <span>{m.label}</span>
        </button>
      ))}
    </div>
  );
};
