
import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { FORUM_TOPICS } from '../constants';

export const ForumPage: React.FC = () => {
  const [filter, setFilter] = useState('Todos');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-6">
          <button className="w-full py-4 bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-600/20 hover:bg-brand-500 transition-all flex items-center justify-center gap-2">
            <Icon name="add" />
            Nova Discussão
          </button>
          
          <div className="bg-surface-card border border-surface-border rounded-2xl p-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 px-2">Categorias</h3>
            <div className="space-y-1">
              {['Todos', 'Frontend', 'Backend', 'DevOps', 'Carreira', 'Off-topic'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    filter === cat ? 'bg-brand-600/10 text-brand-500' : 'text-slate-400 hover:bg-surface-dark hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-card border border-surface-border rounded-2xl p-6 text-center space-y-4">
            <Icon name="workspace_premium" className="text-4xl text-amber-500" fill={true} />
            <h4 className="text-white font-bold text-sm">Top Contribuidores</h4>
            <div className="flex justify-center -space-x-2">
              {[1, 2, 3, 4, 5].map(i => (
                <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} className="size-8 rounded-full border-2 border-surface-card" alt="" />
              ))}
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">Venha ser um mentor!</p>
          </div>
        </aside>

        {/* Main Forum List */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-white font-display">Comunidade PortalDev</h1>
            <div className="flex items-center bg-surface-card border border-surface-border rounded-xl px-3 py-1 text-sm text-slate-400">
              <Icon name="search" className="mr-2 text-base" />
              <input type="text" placeholder="Buscar tópicos..." className="bg-transparent border-none focus:ring-0 p-1 text-xs" />
            </div>
          </div>

          <div className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden divide-y divide-surface-border">
            {FORUM_TOPICS.map(topic => (
              <div key={topic.id} className="p-6 hover:bg-surface-hover/50 transition-colors flex gap-5">
                <div className="hidden sm:flex flex-col items-center justify-center bg-surface-dark rounded-2xl w-16 h-20 border border-surface-border shrink-0">
                  <span className="text-lg font-black text-white leading-none">{topic.replies}</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase mt-1">respostas</span>
                </div>
                
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-1">
                    {topic.isSolved && (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">
                        <Icon name="check" className="text-[10px]" />
                        Resolvido
                      </span>
                    )}
                    <span className="text-[9px] font-bold text-brand-500 uppercase tracking-widest">{topic.category}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2 leading-tight hover:text-brand-500 transition-colors cursor-pointer">
                    {topic.title}
                  </h3>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase">
                    <div className="flex items-center gap-2">
                      <img src={topic.authorAvatar} className="size-4 rounded-full" alt="" />
                      <span className="text-slate-400">{topic.author}</span>
                    </div>
                    <span>•</span>
                    <span>{topic.lastActivity}</span>
                  </div>
                </div>

                <div className="hidden lg:flex flex-col items-end justify-center text-slate-500 gap-1 min-w-[100px]">
                   <div className="flex items-center gap-1.5 text-xs">
                     <Icon name="visibility" className="text-base" />
                     {topic.views}
                   </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-8">
            <button className="px-6 py-2 bg-surface-card border border-surface-border rounded-xl text-sm font-bold text-slate-400 hover:text-white transition-all">
              Carregar mais discussões
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
