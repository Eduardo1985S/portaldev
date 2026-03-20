"use client";

import React, { useEffect, useState } from 'react';
import { Icon } from './Icon';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-slate-200 dark:bg-surface-card border border-slate-300 dark:border-surface-border text-slate-600 dark:text-slate-400 hover:text-brand-500 transition-all active:scale-90 group relative"
      aria-label="Alternar tema"
    >
      <div className="relative size-6 overflow-hidden">
        <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${isDark ? 'translate-y-0 rotate-0' : '-translate-y-full -rotate-90'}`}>
          <Icon name="dark_mode" fill={true} />
        </div>
        <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${!isDark ? 'translate-y-0 rotate-0' : 'translate-y-full rotate-90'}`}>
          <Icon name="light_mode" fill={true} />
        </div>
      </div>
      
      {/* Tooltip */}
      <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
        {isDark ? 'Mudar para Claro' : 'Mudar para Escuro'}
      </span>
    </button>
  );
};
