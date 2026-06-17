import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useAttendanceLocal } from '../../hooks/useAttendance';
import { LogOut, User, Navigation } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Header = () => {
  const { user, logout } = useAuth();
  const { isCheckedIn } = useAttendanceLocal();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-blue-500 text-white p-1.5 rounded-lg">
            <Navigation className="h-5 w-5" />
          </div>
          <span className="font-bold text-lg hidden sm:block">Driver Console</span>
        </Link>
        
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-xs text-[var(--text-muted)]">{user.employeeId}</span>
              </div>
              
              <div className="relative">
                <div className="h-8 w-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] flex items-center justify-center">
                  <User className="h-4 w-4 text-[var(--text-muted)]" />
                </div>
                <div className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-dark)] ${isCheckedIn ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="ml-2 p-2 text-[var(--text-muted)] hover:text-white hover:bg-[var(--bg-surface)] rounded-md transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
