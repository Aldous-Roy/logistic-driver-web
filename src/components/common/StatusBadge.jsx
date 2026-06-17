import React from 'react';
import { clsx } from 'clsx';
import { StopStatus } from '../../utils/constants';

export const StatusBadge = ({ status, className }) => {
  let colorClass = 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  let label = status;

  switch (status) {
    case StopStatus.PENDING:
      colorClass = 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      break;
    case StopStatus.ROUTED:
      colorClass = 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      break;
    case StopStatus.OUT_FOR_DELIVERY:
      colorClass = 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      label = 'OUT FOR DELIVERY';
      break;
    case StopStatus.DELIVERED:
      colorClass = 'bg-green-500/20 text-green-400 border-green-500/30';
      break;
    case StopStatus.FAILED:
      colorClass = 'bg-red-500/20 text-red-400 border-red-500/30';
      break;
    default:
      break;
  }

  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
      colorClass,
      className
    )}>
      {label}
    </span>
  );
};
