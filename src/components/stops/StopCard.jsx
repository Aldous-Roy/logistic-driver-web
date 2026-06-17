import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { StopStatus } from '../../utils/constants';
import { formatTime } from '../../utils/format';
import { clsx } from 'clsx';

export const StopCard = ({ stop, onClick, isNext, onAction }) => {
  const {
    sequenceNumber,
    customerName,
    deliveryAddress,
    status,
    timeWindowStart,
    timeWindowEnd
  } = stop;

  const isActive = status === StopStatus.OUT_FOR_DELIVERY;
  const isCompleted = status === StopStatus.DELIVERED || status === StopStatus.FAILED;

  return (
    <div 
      onClick={onClick}
      className={clsx(
        'card p-4 cursor-pointer relative overflow-hidden transition-all',
        isNext && 'border-blue-500 shadow-md',
        isActive && 'border-yellow-500 bg-yellow-500/5',
        isCompleted && 'opacity-70'
      )}
    >
      {isNext && (
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
      )}
      {isActive && (
        <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500 animate-pulse"></div>
      )}
      
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={clsx(
            "flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm",
            isCompleted ? "bg-gray-700 text-gray-300" : 
            isActive ? "bg-yellow-500 text-white" : 
            isNext ? "bg-blue-500 text-white" : "bg-[var(--bg-surface)] text-[var(--text-main)]"
          )}>
            {sequenceNumber}
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-main)] line-clamp-1">{customerName}</h3>
            <StatusBadge status={status} className="mt-1" />
          </div>
        </div>
      </div>

      <div className="space-y-2 text-sm text-[var(--text-muted)] mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="line-clamp-2">{deliveryAddress}</span>
        </div>
        
        {(timeWindowStart || timeWindowEnd) && (
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" />
            <span>
              {formatTime(timeWindowStart)} - {formatTime(timeWindowEnd)}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border-color)]">
        {(status === StopStatus.PENDING || status === StopStatus.ROUTED) && (
          <button 
            onClick={(e) => { e.stopPropagation(); onAction('start'); }}
            className="flex-1 btn btn-primary text-xs py-1.5"
          >
            Start Delivery
          </button>
        )}
        
        {status === StopStatus.OUT_FOR_DELIVERY && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); onAction('complete'); }}
              className="flex-1 btn btn-success text-xs py-1.5"
            >
              Complete
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onAction('fail'); }}
              className="flex-1 btn btn-danger text-xs py-1.5"
            >
              Fail
            </button>
          </>
        )}

        <button className="btn btn-secondary text-xs py-1.5 px-3">
          Details
        </button>
      </div>
    </div>
  );
};
