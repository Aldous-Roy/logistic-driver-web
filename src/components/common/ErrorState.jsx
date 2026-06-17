import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export const ErrorState = ({ title = 'Something went wrong', message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center card border-red-900/30">
      <div className="h-12 w-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
        <AlertCircle className="h-6 w-6 text-red-500" />
      </div>
      <h3 className="text-lg font-medium text-[var(--text-main)] mb-1">{title}</h3>
      <p className="text-[var(--text-muted)] text-sm max-w-sm mb-6">{message}</p>
      
      {onRetry && (
        <button onClick={onRetry} className="btn btn-secondary flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      )}
    </div>
  );
};
