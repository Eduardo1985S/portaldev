
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

export const Navbar: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center bg-brand-600 rounded-xl p-2 shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
              <Icon name="terminal" className="text-white font-bold" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
              Portal<span className="text-brand-500">Dev</span>
            </h2>
          </Link>
          
          <nav className="hidden md:flex flex-1 justify-center gap-6 lg:gap-8">
            <Link to="/" className={`text-sm font-semibold transition-colors relative group ${isActive('/') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Explorar
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link to="/resources" className={`text-sm font-semibold transition-colors relative group ${isActive('/resources') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Materiais
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/resources') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link to="/devlife" className={`text-sm font-semibold transition-colors relative group ${isActive('/devlife') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              DevLife
              <span className="absolute -top-1 -right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
              </span>
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/devlife') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link to="/forum" className={`text-sm font-semibold transition-colors relative group ${isActive('/forum') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Comunidade
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/forum') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link to="/curriculum" className={`text-sm font-semibold transition-colors relative group ${isActive('/curriculum') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Grade
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/curriculum') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <ThemeToggle />
            
            <Link to="/dashboard" className="hidden sm:block h-10 w-10 overflow-hidden rounded-full border-2 border-slate-200 dark:border-surface-border cursor-pointer hover:border-accent-blue/50 transition-colors">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpXFBTWzIs8agSjvxVftyXufRyocREMFSNSs0hdga4ndJo3sB9WR7sZOD5uyVyBwYNuRwUXZ2ERzV7vodFjqDxGMt9px_YfyFVavggT6R_2FKwFYqEtGx0-qLzX5DZ0UoSP58Yj6yJlASQhv7R7cDC2oNznqJKdVZKaUyvFyr9r4koXPPY8fouDZrU6JJuq832fk7gjD6BEHacOYXEKPc1-houAaLOI3QKgDRmT_4uY-J7Ct11wUYvm2-dgd79kQVKM5h1WbIhgal9" alt="Perfil" className="h-full w-full object-cover" />
            </Link>
            <button className="hidden sm:inline-flex items-center justify-center rounded-xl h-11 px-6 bg-brand-600 text-white text-sm font-bold hover:bg-brand-500 transition-all shadow-lg shadow-brand-600/25">
              Portal do Aluno
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
