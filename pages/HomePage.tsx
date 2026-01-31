
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { WallOfWins } from '../components/WallOfWins';
import { TECH_NEWS, FORUM_TOPICS, MOCK_SOCIAL_POSTS } from '../constants';

export const HomePage: React.FC = () => {
  return (
    <div className="hero-grid">
      <WallOfWins />
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
                <Icon name="bolt" className="text-sm" fill={true} />
                Portal do Aluno Ativo
              </div>
              <h1 className="text-white text-5xl sm:text-7xl font-black leading-tight font-display tracking-tighter italic">
                A Elite do <br/>
                <span className="text-brand-500 not-italic">Desenvolvimento</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Conecte-se com os melhores, compartilhe seus projetos e acelere sua carreira com recursos de nível internacional.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link to="/devlife" className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-xl shadow-brand-600/30 flex items-center gap-2 group">
                  <Icon name="photo_camera" className="group-hover:rotate-12 transition-transform" />
                  Ver DevLife
                </Link>
                <Link to="/forum" className="bg-surface-card border border-surface-border text-white font-bold py-4 px-8 rounded-2xl hover:bg-surface-hover transition-all flex items-center gap-2">
                  <Icon name="forum" />
                  Comunidade
                </Link>
              </div>
            </div>
            
            <div className="w-full lg:w-[450px] space-y-6">
              <h3 className="text-white font-bold flex items-center gap-2 uppercase text-xs tracking-[0.2em] mb-4">
                <Icon name="chat_bubble" className="text-brand-500 text-base" fill={true} />
                Últimas no Fórum
              </h3>
              {FORUM_TOPICS.slice(0, 3).map(topic => (
                <div key={topic.id} className="bg-surface-card/50 backdrop-blur-sm border border-surface-border p-4 rounded-xl flex items-center gap-4 group cursor-pointer hover:border-brand-500/30 transition-all">
                  <img src={topic.authorAvatar} className="size-10 rounded-full border border-surface-border" alt="" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-bold truncate group-hover:text-brand-500 transition-colors">{topic.title}</h4>
                    <p className="text-slate-500 text-[10px] uppercase font-bold mt-1">{topic.lastActivity} • {topic.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Icon name="comment" className="text-sm" />
                    {topic.replies}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mini Feed Visual na Home */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/20">
              <Icon name="auto_awesome" fill={true} />
            </div>
            <div>
              <h2 className="text-white text-3xl font-black font-display tracking-tight">O que está bombando</h2>
              <p className="text-slate-500 text-sm uppercase font-bold tracking-widest">Feed exclusivo dos alunos</p>
            </div>
          </div>
          <Link to="/devlife" className="text-brand-500 font-bold hover:underline flex items-center gap-2">
            Entrar no DevLife <Icon name="arrow_forward" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_SOCIAL_POSTS.map(post => (
            <div key={post.id} className="bg-surface-card border border-surface-border rounded-3xl overflow-hidden group hover:border-brand-500/40 transition-all shadow-xl">
              <div className="relative aspect-square overflow-hidden bg-surface-dark">
                <img src={post.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                  <div className="flex flex-col items-center text-white gap-1">
                    <Icon name="favorite" className="text-2xl text-brand-500" fill={true} />
                    <span className="text-xs font-black">{post.likes}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                 <div className="flex items-center gap-2 mb-2">
                    <img src={post.avatar} className="size-5 rounded-full" alt="" />
                    <span className="text-[10px] text-white font-bold">{post.author}</span>
                 </div>
                 <p className="text-slate-400 text-[11px] line-clamp-1">{post.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Notícias Tech */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-white text-3xl font-bold font-display tracking-tight mb-2">Feed de Notícias & Tech</h2>
            <p className="text-slate-500">O que está acontecendo no ecossistema agora.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECH_NEWS.map(news => (
            <div key={news.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl aspect-video mb-6 border border-surface-border shadow-2xl">
                <img src={news.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-brand-600/80 backdrop-blur-md text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                    {news.category}
                  </span>
                </div>
              </div>
              <div className="space-y-3 px-2">
                <div className="text-brand-500 text-[10px] font-bold uppercase tracking-widest">{news.date}</div>
                <h3 className="text-white text-xl font-bold group-hover:text-brand-400 transition-colors leading-tight font-display">{news.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{news.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
