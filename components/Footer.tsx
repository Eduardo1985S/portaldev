
import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-card border-t border-surface-border pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-brand-600 rounded-lg p-1.5 shadow-lg shadow-brand-600/20">
                <Icon name="terminal" className="text-white text-2xl" />
              </div>
              <span className="text-2xl font-extrabold text-white font-display">Portal<span className="text-brand-500">Dev</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-xs">
              The premium destination for modern developers looking to elevate their skills and keep up with the tech landscape.
            </p>
            <div className="flex gap-4">
              {['share', 'rss_feed', 'chat'].map(icon => (
                <button key={icon} className="size-10 flex items-center justify-center bg-surface-dark border border-surface-border rounded-xl hover:text-brand-500 transition-all hover:border-brand-500/50">
                  <Icon name={icon} className="text-xl" />
                </button>
              ))}
            </div>
          </div>
          {['Learn', 'Explore', 'Support', 'Company'].map((col) => (
            <div key={col} className="md:col-span-1">
              <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-6 font-display">{col}</h4>
              <ul className="space-y-4">
                {['Item One', 'Item Two', 'Item Three', 'Item Four'].map(item => (
                  <li key={item}><a href="#" className="text-sm text-slate-500 hover:text-brand-500 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-surface-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 font-medium">
            © 2024 PortalDev Platform. Powered by Passion & Code.
          </p>
          <div className="flex items-center gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-emerald-500"></span> System Operational</span>
            <span className="hover:text-white transition-colors cursor-pointer">Security Center</span>
            <span className="hover:text-white transition-colors cursor-pointer">API Status</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
