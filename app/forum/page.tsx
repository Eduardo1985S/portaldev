import React from 'react';
import Link from 'next/link';
import { getTopics } from '@/app/actions/forumActions';
import { Icon } from '@/components/Icon';
import { formatRelativeTime, formatName } from '@/lib/formatters';

export const dynamic = 'force-dynamic';

export default async function ForumPage() {
  const topics = await getTopics() as any[];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Icon name="list" className="text-brand-500" />
          Tópicos Recentes
        </h2>
        <Link 
          href="/forum/create" 
          className="bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-brand-600/30 flex items-center gap-2"
        >
          <Icon name="add" /> Novo Tópico
        </Link>
      </div>

      <div className="space-y-4">
        {topics.length === 0 ? (
          <div className="bg-surface-card border border-surface-border rounded-2xl p-12 text-center">
            <Icon name="chat_bubble_outline" className="text-6xl text-slate-500 mb-4" />
            <h3 className="text-white text-xl font-bold mb-2">Nenhum tópico ainda!</h3>
            <p className="text-slate-400 mb-6">Seja o primeiro a iniciar uma discussão maravilhosa na nossa comunidade.</p>
            <Link href="/forum/create" className="text-brand-500 font-bold hover:underline">
              Criar Tópico Agora
            </Link>
          </div>
        ) : (
          topics.map(topic => (
            <Link href={`/forum/${topic.id}`} key={topic.id} className="block bg-surface-card border border-surface-border p-6 rounded-2xl hover:border-brand-500/40 transition-colors group">
              <div className="flex gap-6">
                <div className="hidden sm:flex flex-col items-center justify-center bg-surface-dark border border-surface-border rounded-xl px-4 py-3 min-w-[80px]">
                  <Icon name="comment" className="text-brand-500 mb-1" />
                  <span className="text-white font-bold text-lg leading-none">{topic.replies}</span>
                  <span className="text-slate-500 text-[10px] uppercase font-bold mt-1">Resp</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="px-2 py-0.5 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase rounded-md">
                       {topic.category}
                     </span>
                     <span className="text-slate-500 text-xs">
                     {formatRelativeTime(topic.created_at)}
                   </span>
                  </div>
                  
                  <h3 className="text-white text-xl font-bold mb-2 group-hover:text-brand-400 transition-colors flex items-center gap-2">
                    {topic.is_resolved === 1 && (
                      <span title="Dúvida Resolvida" className="text-emerald-500">
                        <Icon name="check_circle" />
                      </span>
                    )}
                    {topic.title}
                  </h3>
                  
                  {topic.tags && topic.tags.trim() !== '' && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {topic.tags.split(',').map((tag: string, index: number) => (
                        <span key={index} className="px-2 py-0.5 rounded-md bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-[10px] uppercase font-bold tracking-wider">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                    {topic.content}
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <div className="size-6 bg-slate-700 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                      {topic.author_name.charAt(0)}
                    </div>
                    <span className="text-slate-300 text-xs font-medium">Por <strong className="text-white">{formatName(topic.author_name)}</strong></span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
