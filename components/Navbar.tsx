
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center bg-brand-600 rounded-xl p-2 shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
              <Icon name="terminal" className="text-white font-bold" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-white font-display">
              Portal<span className="text-brand-500">Dev</span>
            </h2>
          </Link>
          
          <nav className="hidden md:flex flex-1 justify-center gap-8">
            <Link to="/" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full"></span>
            </Link>
            <Link to="/resources" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group">
              Resources
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full"></span>
            </Link>
            <Link to="/dashboard" className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group">
              Dashboard
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full"></span>
            </Link>
          </nav>

          <div className="flex items-center gap-5">
            <button className="hidden sm:inline-flex items-center text-sm font-bold text-slate-300 hover:text-white transition-colors">
              Log In
            </button>
            <button className="inline-flex items-center justify-center rounded-xl h-11 px-6 bg-brand-600 text-white text-sm font-bold hover:bg-brand-500 hover:translate-y-[-1px] active:translate-y-[1px] transition-all shadow-lg shadow-brand-600/25">
              Get Started
            </button>
            <Link to="/dashboard" className="hidden sm:block h-10 w-10 overflow-hidden rounded-full border-2 border-surface-border cursor-pointer hover:border-brand-500/50 transition-colors">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpXFBTWzIs8agSjvxVftyXufRyocREMFSNSs0hdga4ndJo3sB9WR7sZOD5uyVyBwYNuRwUXZ2ERzV7vodFjqDxGMt9px_YfyFVavggT6R_2FKwFYqEtGx0-qLzX5DZ0UoSP58Yj6yJlASQhv7R7cDC2oNznqJKdVZKaUyvFyr9r4koXPPY8fouDZrU6JJuq832fk7gjD6BEHacOYXEKPc1-houAaLOI3QKgDRmT_4uY-J7Ct11wUYvm2-dgd79kQVKM5h1WbIhgal9" alt="Profile" className="h-full w-full object-cover" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
