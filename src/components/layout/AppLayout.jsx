import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-dark)] flex flex-col text-[var(--text-main)]">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};
