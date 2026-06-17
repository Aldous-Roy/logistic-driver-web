import React from 'react';
import { useAttendanceLocal, useCheckIn, useCheckOut } from '../../hooks/useAttendance';
import { formatTime } from '../../utils/format';
import { LogIn, LogOut, Clock } from 'lucide-react';
import { clsx } from 'clsx';

export const AttendancePanel = () => {
  const { isCheckedIn, checkedInAt, updateState } = useAttendanceLocal();
  const { mutate: checkIn, isPending: isCheckingIn } = useCheckIn(updateState);
  const { mutate: checkOut, isPending: isCheckingOut } = useCheckOut(updateState);

  return (
    <div className="card p-5 mb-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className={clsx(
            "h-12 w-12 rounded-full flex items-center justify-center shrink-0",
            isCheckedIn ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-400"
          )}>
            {isCheckedIn ? <LogIn className="h-6 w-6" /> : <LogOut className="h-6 w-6" />}
          </div>
          <div>
            <h3 className="font-semibold text-lg">
              {isCheckedIn ? 'Checked In' : 'Checked Out'}
            </h3>
            {isCheckedIn && checkedInAt ? (
              <p className="text-sm text-[var(--text-muted)] flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> Since {formatTime(checkedInAt)}
              </p>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">
                Ready for today's deliveries?
              </p>
            )}
          </div>
        </div>

        <div className="w-full sm:w-auto">
          {isCheckedIn ? (
            <button 
              onClick={() => checkOut()} 
              disabled={isCheckingOut}
              className="btn btn-secondary w-full sm:w-auto text-red-400 hover:text-red-300 hover:border-red-500/50"
            >
              {isCheckingOut ? 'Processing...' : 'Check Out'}
            </button>
          ) : (
            <button 
              onClick={() => checkIn()} 
              disabled={isCheckingIn}
              className="btn btn-primary w-full sm:w-auto px-8"
            >
              {isCheckingIn ? 'Processing...' : 'Check In'}
            </button>
          )}
        </div>
        
      </div>
    </div>
  );
};
