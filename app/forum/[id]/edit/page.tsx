import React from 'react';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getTopicById } from '@/app/actions/forumActions';
import { getSession } from '@/lib/session';
import { Icon } from '@/components/Icon';
import EditTopicForm from './EditTopicForm';

export default async function EditTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const topicId = parseInt(resolvedParams.id, 10);
  
  if (isNaN(topicId)) notFound();

  const topic = await getTopicById(topicId) as any;
  if (!topic) notFound();

  const session = await getSession();
  const isAdmin = session?.user?.role === 'admin';
  const isAuthor = session?.user?.id === topic.author_id;

  if (!isAdmin && !isAuthor) {
    redirect(`/forum/${topicId}`);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href={`/forum/${topicId}`} className="text-slate-400 hover:text-white flex items-center gap-2 font-medium mb-8 w-fit transition-colors">
        <Icon name="arrow_back" /> Voltar para o tópico
      </Link>
      
      <div className="bg-surface-card border border-surface-border rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="mb-8 border-b border-surface-border pb-6">
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
             <Icon name="edit_document" className="text-brand-500" />
             Editar Tópico
          </h2>
          <p className="text-slate-400">Atualize o título, conteúdo ou mude as tags da sua publicação.</p>
        </div>
        
        <EditTopicForm topic={topic} />
      </div>
    </div>
  );
}
