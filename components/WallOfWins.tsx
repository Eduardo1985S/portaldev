
import React from 'react';
import { Icon } from './Icon';

export const WallOfWins: React.FC = () => {
  const wins = [
    { user: 'felipe.dev', achievement: 'foi contratado como Jr na Google! 🎉', color: 'text-emerald-400' },
    { user: 'ana_codes', achievement: 'completou o desafio de 30 dias de CSS! ✨', color: 'text-amber-400' },
    { user: 'moura.tech', achievement: 'subiu seu primeiro app para a App Store! 📱', color: 'text-brand-400' },
    { user: 'julia.cloud', achievement: 'conquistou a certificação AWS Practitioner! ☁️', color: 'text-blue-400' },
    { user: 'lucas.js', achievement: 'resolveu 100 leetcode em um mês! 🔥', color: 'text-orange-400' },
  ];

  return (
    <div className="w-full bg-brand-600/10 border-y border-brand-500/20 py-2.5 overflow-hidden whitespace-nowrap relative flex items-center">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface-dark to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface-dark to-transparent z-10"></div>
      
      <div className="flex animate-marquee gap-12 items-center">
        {[...wins, ...wins].map((win, i) => (
          <div key={i} className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
            <span className="text-white">{win.user}</span>
            <span className={win.color}>{win.achievement}</span>
            <span className="mx-4 text-slate-700">|</span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};
