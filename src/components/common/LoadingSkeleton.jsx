import React from 'react';

export const LoadingSkeleton = ({ count = 3, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-4 animate-pulse">
          <div className="h-4 bg-[var(--bg-surface)] rounded w-3/4 mb-4"></div>
          <div className="h-3 bg-[var(--bg-surface)] rounded w-1/2 mb-2"></div>
          <div className="h-3 bg-[var(--bg-surface)] rounded w-5/6"></div>
        </div>
      ))}
    </div>
  );
};
