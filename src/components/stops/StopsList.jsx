import React from 'react';
import { StopCard } from './StopCard';
import { StopStatus } from '../../utils/constants';

export const StopsList = ({ stops, onStopClick, onStopAction }) => {
  if (!stops || stops.length === 0) return null;

  // Find the first non-completed stop to highlight as "next"
  const nextStopIndex = stops.findIndex(
    s => s.status !== StopStatus.DELIVERED && s.status !== StopStatus.FAILED
  );

  return (
    <div className="flex flex-col gap-4 pb-20">
      {stops.map((stop, index) => (
        <StopCard 
          key={stop.orderId || stop.id} 
          stop={stop} 
          isNext={index === nextStopIndex && stop.status !== StopStatus.OUT_FOR_DELIVERY}
          onClick={() => onStopClick(stop)}
          onAction={(action) => onStopAction(stop, action)}
        />
      ))}
    </div>
  );
};
