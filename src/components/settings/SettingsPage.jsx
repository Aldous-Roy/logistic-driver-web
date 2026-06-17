import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, Shield, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { useState } from 'react';

export const SettingsPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Settings className="h-6 w-6 text-blue-500" /> Settings & Profile
      </h1>

      <div className="card overflow-hidden">
        <div className="bg-[var(--bg-surface)] p-6 flex flex-col items-center text-center border-b border-[var(--border-color)]">
          <div className="h-20 w-20 bg-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <User className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-[var(--text-muted)] flex items-center gap-1 mt-1 justify-center">
            <Shield className="h-4 w-4" /> {user.role}
          </p>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-[var(--border-color)]">
            <span className="text-[var(--text-muted)]">Employee ID</span>
            <span className="font-medium">{user.employeeId}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-[var(--border-color)]">
            <span className="text-[var(--text-muted)]">App Version</span>
            <span className="font-medium">1.0.0</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setIsLogoutOpen(true)}
        className="w-full btn btn-danger py-3 text-base flex items-center justify-center gap-2"
      >
        <LogOut className="h-5 w-5" /> Sign Out
      </button>

      <ConfirmDialog
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        onConfirm={handleLogout}
        title="Sign Out"
        message="Are you sure you want to sign out? You will stop receiving updates and location tracking will stop."
        confirmText="Sign Out"
        isDestructive={true}
      />
    </div>
  );
};
