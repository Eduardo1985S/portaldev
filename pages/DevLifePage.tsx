
import React from 'react';
import { Icon } from '../components/Icon';
import { WallOfWins } from '../components/WallOfWins';
import { MOCK_SOCIAL_POSTS } from '../constants';

export const DevLifePage: React.FC = () => {
  const stories = [
    { name: 'Seu Story', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpXFBTWzIs8agSjvxVftyXufRyocREMFSNSs0hdga4ndJo3sB9WR7sZOD5uyVyBwYNuRwUXZ2ERzV7vodFjqDxGMt9px_YfyFVavggT6R_2FKwFYqEtGx0-qLzX5DZ0UoSP58Yj6yJlASQhv7R7cDC2oNznqJKdVZKaUyvFyr9r4koXPPY8fouDZrU6JJuq832fk7gjD6BEHacOYXEKPc1-houAaLOI3QKgDRmT_4uY-J7Ct11wUYvm2-dgd79kQVKM5h1WbIhgal9', isUser: true },
    { name: 'felipe.dev', avatar: 'https://i.pravatar.cc/150?u=felipe' },
    { name: 'ana_codes', avatar: 'https://i.pravatar.cc/150?u=ana' },
    { name: 'dev_moura', avatar: 'https://i.pravatar.cc/150?u=moura' },
    { name: 'julia.cloud', avatar: 'https://i.pravatar.cc/150?u=julia' },
    { name: 'marcos.ts', avatar: 'https://i.pravatar.cc/150?u=marcos' },
    { name: 'rebecca.js', avatar: 'https://i.pravatar.cc/150?u=rebecca' },
  ];

  return (
    <div className="min-h-screen bg-surface-dark">
      <WallOfWins />
      
      <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Main Feed Column */}
        <div className="flex-1 space-y-8">
          {/* Stories Bar */}
          <div className="bg-surface-card/50 backdrop-blur-xl border border-surface-border p-5 rounded-[2.5rem] flex gap-5 overflow-x-auto no-scrollbar shadow-2xl">
            {stories.map((story, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group">
                <div className={`p-1 rounded-full ${story.isUser ? 'bg-slate-800' : 'bg-gradient-to-tr from-brand-600 via-brand-400 to-accent-purple'} group-hover:scale-110 transition-transform duration-300 ring-2 ring-transparent group-hover:ring-brand-500/30`}>
                  <div className="size-16 rounded-full border-4 border-surface-card overflow-hidden">
                    <img src={story.avatar} className="w-full h-full object-cover" alt="" />
                  </div>
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${story.isUser ? 'text-slate-500' : 'text-slate-200'} group-hover:text-brand-400 truncate w-20 text-center transition-colors`}>
                  {story.name}
                </span>
              </div>
            ))}
          </div>

          {/* New Post Box */}
          <div className="bg-surface-card border border-surface-border p-6 rounded-[2rem] flex gap-4 items-start shadow-xl">
            <img src={stories[0].avatar} className="size-12 rounded-full border-2 border-surface-border" alt="" />
            <div className="flex-1">
              <textarea 
                placeholder="Qual o desafio de hoje?" 
                className="w-full bg-surface-dark/50 border border-surface-border rounded-2xl p-5 text-sm text-white focus:ring-brand-500 focus:border-brand-500 transition-all resize-none h-28 placeholder:text-slate-600 font-medium"
              ></textarea>
              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2">
                  <button className="p-3 text-slate-400 hover:text-brand-500 hover:bg-brand-500/10 rounded-2xl transition-all border border-transparent hover:border-brand-500/20">
                    <Icon name="image" />
                  </button>
                  <button className="p-3 text-slate-400 hover:text-brand-500 hover:bg-brand-500/10 rounded-2xl transition-all border border-transparent hover:border-brand-500/20">
                    <Icon name="videocam" />
                  </button>
                  <button className="p-3 text-slate-400 hover:text-brand-500 hover:bg-brand-500/10 rounded-2xl transition-all border border-transparent hover:border-brand-500/20">
                    <Icon name="tag" />
                  </button>
                </div>
                <button className="px-8 py-3 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-500 transition-all text-sm shadow-lg shadow-brand-600/20 uppercase tracking-widest">
                  Publicar
                </button>
              </div>
            </div>
          </div>

          {/* Feed Posts */}
          <div className="space-y-12">
            {MOCK_SOCIAL_POSTS.map(post => (
              <div key={post.id} className="bg-surface-card border border-surface-border rounded-[2.5rem] overflow-hidden shadow-2xl group/post">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-0.5 rounded-full bg-gradient-to-tr from-brand-600 to-accent-purple">
                      <img src={post.avatar} className="size-10 rounded-full border-2 border-surface-card" alt="" />
                    </div>
                    <div>
                      <h4 className="text-white text-base font-black font-display tracking-tight">{post.author}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-brand-500 font-black uppercase tracking-tighter">Student Pro</span>
                        <span className="text-slate-700">•</span>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{post.timeAgo} atrás</p>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-slate-600 hover:text-white hover:bg-surface-hover rounded-xl transition-all">
                    <Icon name="more_horiz" />
                  </button>
                </div>

                <div className="relative aspect-square sm:aspect-[4/3] bg-surface-dark overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover transition-transform duration-700 group-hover/post:scale-105" alt="" />
                  {/* Action Heart Animation would trigger here on double tap */}
                </div>

                <div className="p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-6">
                      <button className="flex items-center gap-2 text-slate-400 hover:text-brand-500 transition-all group/like">
                        <Icon name="favorite" className="text-2xl group-active/like:scale-150 transition-transform" />
                        <span className="text-sm font-black text-white">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-all">
                        <Icon name="chat_bubble" className="text-2xl" />
                        <span className="text-sm font-black text-white">{post.comments}</span>
                      </button>
                    </div>
                    <button className="text-slate-400 hover:text-brand-500 transition-all">
                      <Icon name="bookmark" className="text-2xl" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      <span className="font-black text-white mr-2 text-base">{post.author}</span>
                      {post.caption}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {['#devlife', '#coding', '#study', '#levelup'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-brand-500/5 text-brand-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-brand-500/10 cursor-pointer hover:bg-brand-500 hover:text-white transition-all">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-surface-border flex gap-4 items-center">
                    <img src={stories[0].avatar} className="size-8 rounded-full border border-surface-border" alt="" />
                    <input 
                      type="text" 
                      placeholder="Elogie o código do colega..." 
                      className="flex-1 bg-surface-dark/50 border border-surface-border rounded-xl px-4 py-2 text-sm text-white focus:ring-1 focus:ring-brand-500 placeholder:text-slate-600 transition-all"
                    />
                    <button className="text-brand-500 text-xs font-black uppercase tracking-widest hover:text-brand-400 transition-colors">Enviar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar - Hall of Fame */}
        <aside className="hidden lg:block w-80 space-y-8">
          <div className="bg-surface-card border border-surface-border rounded-[2rem] p-8 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-white font-black text-sm uppercase tracking-[0.2em]">Hall of Fame</h3>
              <Icon name="workspace_premium" className="text-amber-500" fill={true} />
            </div>
            <div className="space-y-6">
              {[
                { name: 'ana_codes', xp: '15.4k XP', pos: 1 },
                { name: 'felipe.dev', xp: '12.8k XP', pos: 2 },
                { name: 'moura.tech', xp: '11.2k XP', pos: 3 },
              ].map(user => (
                <div key={user.name} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-black ${user.pos === 1 ? 'text-amber-500' : 'text-slate-600'}`}>0{user.pos}</span>
                    <img src={`https://i.pravatar.cc/150?u=${user.name}`} className="size-10 rounded-xl border border-surface-border group-hover:border-brand-500 transition-colors" alt="" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white group-hover:text-brand-400 transition-colors">{user.name}</span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">{user.xp}</span>
                    </div>
                  </div>
                  <Icon name="arrow_upward" className="text-emerald-500 text-xs" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-brand-600 to-brand-900 rounded-[2rem] p-8 text-center space-y-4 shadow-2xl">
            <Icon name="rocket_launch" className="text-4xl text-white animate-bounce" />
            <h4 className="text-white font-black text-lg font-display tracking-tight">Poste seus progressos!</h4>
            <p className="text-brand-100 text-xs leading-relaxed opacity-80">
              Devs que compartilham o que aprendem fixam 90% mais o conteúdo. Use a hashtag #AprendiNoPortalDev
            </p>
            <button className="w-full py-3 bg-white text-brand-700 font-black rounded-2xl hover:bg-brand-50 transition-all text-xs uppercase tracking-widest shadow-lg">
              Começar Agora
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
