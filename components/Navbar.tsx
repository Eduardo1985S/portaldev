"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';
import { formatName } from '@/lib/formatters';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/roles';
import { ThemeToggle } from './ThemeToggle';
import { Button, Dropdown } from 'antd';
import { logoutAction } from '@/app/actions/logoutAction';

interface NavbarProps {
  user?: any;
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const pathname = usePathname();
  
  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center bg-brand-600 rounded-xl p-2 shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
              <Icon name="terminal" className="text-white font-bold" />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
              Portal<span className="text-brand-500">Dev</span>
            </h2>
          </Link>
          
          <nav className="hidden md:flex flex-1 justify-center gap-6 lg:gap-8">
            <Link href="/" className={`text-sm font-semibold transition-colors relative group ${isActive('/') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Explorar
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link href="/resources" className={`text-sm font-semibold transition-colors relative group ${isActive('/resources') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Materiais
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/resources') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link href="/devlife" className={`text-sm font-semibold transition-colors relative group ${isActive('/devlife') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              DevLife
              <span className="absolute -top-1 -right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
              </span>
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/devlife') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link href="/forum" className={`text-sm font-semibold transition-colors relative group ${isActive('/forum') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Comunidade
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/forum') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link href="/curriculum" className={`text-sm font-semibold transition-colors relative group ${isActive('/curriculum') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Plano de curso
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/curriculum') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link href="/cronograma" className={`text-sm font-semibold transition-colors relative group ${isActive('/cronograma') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-accent-blue'}`}>
              Cronograma
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-accent-blue transition-all ${isActive('/cronograma') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <ThemeToggle />
            
            {user ? (
              <Dropdown 
                menu={{ 
                  items: [
                    { key: '1', label: <div className="font-bold">{user.name}</div>, disabled: true },
                    { key: '2', label: user.turma ? 'Turma: ' + user.turma : user.email, disabled: true },
                    { key: 'role', label: <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${ROLE_COLORS[user.role as keyof typeof ROLE_COLORS] || ROLE_COLORS.aluno}`}>{ROLE_LABELS[user.role as keyof typeof ROLE_LABELS] || 'Aluno'}</span>, disabled: true },
                    { type: 'divider' },
                    { key: 'dashboard', label: 'Meu painel', icon: <Icon name="dashboard" className="text-brand-500"/>, onClick: () => window.location.href = '/dashboard' },
                    { key: 'profile', label: 'Meu Perfil', icon: <Icon name="person" className="text-brand-500"/>, onClick: () => window.location.href = '/profile' },
                    ...(user.role === 'professor' ? [{ key: 'admin', label: 'Painel Admin', icon: <Icon name="admin_panel_settings" className="text-amber-500"/>, onClick: () => window.location.href = '/admin' }] : []),
                    { key: '3', label: 'Sair / Logout', icon: <Icon name="logout" className="text-red-500"/>, onClick: () => logoutAction() }
                  ] 
                }} 
                trigger={['click']}
              >
                <div className="cursor-pointer flex items-center gap-2 hover:bg-surface-border p-1 pr-3 rounded-full transition-colors">
                   <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-brand-500 bg-brand-600 flex items-center justify-center text-white font-bold">
                     {user.avatar ? (
                       <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                     ) : (
                       user.name.charAt(0)
                     )}
                   </div>
                   <div className="hidden md:block pl-2">
                      <p className="text-sm font-bold text-slate-800 dark:text-white leading-none">
                        {formatName(user.name)}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-1">
                        {ROLE_LABELS[user.role as keyof typeof ROLE_LABELS] || 'Aluno'} • {user.turma || 'Portal Dev'}
                      </p>
                    </div>
                   <Icon name="expand_more" className="text-slate-400 text-sm" />
                </div>
              </Dropdown>
            ) : (
              <Link href="/login">
                <Button type="primary" className="hidden sm:inline-flex items-center justify-center rounded-xl h-11 px-6 bg-brand-600 text-white text-sm font-bold hover:bg-brand-500 transition-all shadow-lg shadow-brand-600/25 border-none">
                  Fazer Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {user && (
        <nav aria-label="Navegação principal" className="md:hidden fixed bottom-0 inset-x-0 z-50 glass-nav border-t border-surface-border">
          <div className="grid grid-cols-5">
            {[
              { href: '/', icon: 'home', label: 'Início' },
              { href: '/devlife', icon: 'photo_camera', label: 'Rede Dev' },
              { href: '/forum', icon: 'forum', label: 'Fórum' },
              { href: '/resources', icon: 'menu_book', label: 'Material' },
              { href: '/cronograma', icon: 'calendar_month', label: 'Datas' },
            ].map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[56px] text-[10px] font-bold ${isActive(item.href) ? 'text-brand-400' : 'text-slate-400'}`}>
                <Icon name={item.icon} className="text-[22px]" fill={isActive(item.href)} />
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
