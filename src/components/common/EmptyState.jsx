import React from 'react';
import { PackageX } from 'lucide-react';

export const EmptyState = ({ icon: Icon = PackageX, title = 'No Data', message = 'There is nothing to show here right now.' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center card border-dashed border-2">
      <div className="h-12 w-12 rounded-full bg-[var(--bg-surface)] flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-[var(--text-muted)]" />
      </div>
      <h3 className="text-lg font-medium text-[var(--text-main)] mb-1">{title}</h3>
      <p className="text-[var(--text-muted)] text-sm max-w-sm">{message}</p>
    </div>
  );
};
