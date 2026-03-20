import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTopicById, getRepliesByTopicId, resolveTopic } from '@/app/actions/forumActions';
import { getSession } from '@/lib/session';
import { Icon } from '@/components/Icon';
import ReplyForm from './ReplyForm';
import ReplyItem from './ReplyItem';
import { formatRelativeTime } from '@/lib/formatters';

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const topicId = parseInt(resolvedParams.id, 10);
  
  if (isNaN(topicId)) notFound();

  const topic = await getTopicById(topicId) as any;
  if (!topic) notFound();

  const replies = await getRepliesByTopicId(topicId) as any[];
  const session = await getSession();

  const isAuthor = session?.user?.id === topic.author_id;
  const isAdmin = session?.user?.role === 'admin';
  const canResolve = (isAuthor || isAdmin) && !topic.is_resolved;

  return (
    <div className="max-w-4xl mx-auto pb-16">
      <Link href="/forum" className="text-slate-400 hover:text-white flex items-center gap-2 font-medium mb-8 w-fit transition-colors">
        <Icon name="arrow_back" /> Voltar para a Comunidade
      </Link>

      {/* Main Topic Card */}
      <div className="bg-surface-card border border-surface-border rounded-3xl p-8 sm:p-12 shadow-2xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-600 to-accent-blue"></div>
        
        <div className="flex items-center gap-3 mb-6">
           <span className="px-3 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase rounded-md tracking-widest">
             {topic.category}
           </span>
           {topic.is_resolved === 1 && (
             <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase rounded-md flex items-center gap-1">
               <Icon name="check_circle" className="text-sm" /> Resolvido
             </span>
           )}
           <span className="text-slate-500 text-sm font-medium">
             Postado {formatRelativeTime(topic.created_at).toLowerCase()}
           </span>
        </div>

        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{topic.title}</h1>
          
          <div className="flex items-center gap-2">
            {canResolve && (
              <Link 
                href={`/forum/${topicId}/edit`}
                className="shrink-0 bg-surfce-dark hover:bg-surface-border text-slate-300 border border-surface-border font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2 text-sm"
              >
                <Icon name="edit" className="text-base" /> Editar
              </Link>
            )}

            {canResolve && !topic.is_resolved && (
              <form action={async () => {
                "use server";
                await resolveTopic(topicId);
              }}>
                <button 
                  type="submit"
                  className="shrink-0 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2 text-sm"
                >
                  <Icon name="task_alt" className="text-base" /> Dar Baixa (Resolvido)
                </button>
              </form>
            )}
          </div>
        </div>
        
        {topic.tags && topic.tags.trim() !== '' && (
          <div className="flex flex-wrap gap-2 mb-8">
            {topic.tags.split(',').map((tag: string, index: number) => (
              <span key={index} className="px-2.5 py-1 rounded-md bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs uppercase font-bold tracking-wider">
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        <div className="text-slate-200 text-lg leading-relaxed whitespace-pre-wrap mb-10">
          {topic.content}
        </div>
        
        <div className="flex items-center gap-4 pt-6 border-t border-surface-border">
          <div className="size-12 bg-slate-700 rounded-full flex items-center justify-center text-white text-lg font-bold">
            {topic.author_name.charAt(0)}
          </div>
          <div>
            <div className="text-slate-300 text-sm">Escrito por</div>
            <div className="text-white font-bold">{topic.author_name}</div>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-6">
        <Icon name="forum" className="text-brand-500" />
        {replies.length} Resposta{replies.length !== 1 ? 's' : ''}
      </h3>

      {/* Replies List */}
      <div className="space-y-6 mb-12">
        {replies.map(reply => (
          <ReplyItem 
            key={reply.id} 
            reply={reply} 
            currentUserId={session?.user?.id} 
            isAdmin={isAdmin} 
            topicId={topicId}
          />
        ))}
      </div>

      {/* Reply Action Form / Message */}
      {isAuthor ? (
        <div className="bg-brand-500/10 border border-brand-500/30 rounded-2xl p-6 text-center">
          <Icon name="info" className="text-3xl text-brand-400 mb-2" />
          <h4 className="text-brand-300 font-bold text-lg mb-1">Este é o seu tópico!</h4>
          <p className="text-brand-400/80 text-sm">Para dar chance aos outros alunos engajarem, não é possível responder aos próprios tópicos no momento.</p>
        </div>
      ) : (
        <ReplyForm topicId={topicId} />
      )}
    </div>
  );
}
