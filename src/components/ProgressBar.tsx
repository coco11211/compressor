import React from 'react';
import { HiOutlineCheckCircle } from 'react-icons/hi2';

interface ProgressBarProps {
  progress: number;
  isProcessing: boolean;
  message?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, isProcessing, message }) => {
  if (!isProcessing && progress === 0) return null;

  const isComplete = progress === 100;

  return (
    <div className="glass-panel p-6 animate-scale-in">
      <div className="flex items-center gap-4">
        {isComplete ? (
          <div className="w-12 h-12 rounded-full bg-accent-success/20 flex items-center justify-center flex-shrink-0 animate-scale-in">
            <HiOutlineCheckCircle className="w-7 h-7 text-accent-success" />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full border-4 border-dark-border border-t-accent-primary animate-spin flex-shrink-0" />
        )}

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-100">
              {isComplete ? 'Completed!' : message || 'Processing...'}
            </span>
            <span className="text-sm font-semibold text-accent-primary">{progress}%</span>
          </div>

          <div className="h-2 bg-dark-elevated rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary transition-all duration-300 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
