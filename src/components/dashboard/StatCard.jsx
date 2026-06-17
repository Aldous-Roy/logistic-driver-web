import React from 'react';

export const StatCard = ({ title, value, icon: Icon, colorClass = 'text-blue-500', bgClass = 'bg-blue-500/10' }) => {
  return (
    <div className="card p-4 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${bgClass}`}>
        <Icon className={`h-6 w-6 ${colorClass}`} />
      </div>
      <div>
        <p className="text-sm text-[var(--text-muted)] font-medium mb-1">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};
