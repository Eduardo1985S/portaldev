"use client";
import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { Icon } from '@/components/Icon';
import { RoleBadge } from '@/components/RoleBadge';
import { ReportButton } from '@/components/ReportButton';
import { formatRelativeTime } from '@/lib/formatters';
import { editReply, deleteReply, markSolution } from '@/app/actions/forumActions';

const { TextArea } = Input;

export default function ReplyItem({ reply, currentUserId, isAdmin, isTopicAuthor, topicId }: {
  reply: any; currentUserId?: string; isAdmin: boolean; isTopicAuthor?: boolean; topicId: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(reply.content);
  const [loading, setLoading] = useState(false);
  const canEdit = currentUserId === reply.author_id || isAdmin;
  const canMarkSolution = (isTopicAuthor || isAdmin) && currentUserId !== reply.author_id && !reply.is_solution;

  const run = async (fn: () => Promise<any>, ok: string) => {
    setLoading(true);
    try { await fn(); message.success(ok); }
    catch (err: any) { message.error(err.message || 'Erro.'); }
    setLoading(false);
  };

  return (
    <div className={`bg-surface-card border p-6 rounded-2xl flex gap-4 sm:gap-6 ${reply.is_solution ? 'border-emerald-500/50' : 'border-surface-border'}`}>
      <div className="size-10 shrink-0 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold">
        {reply.author_name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <span className="text-white font-bold">{reply.author_name}</span>
          <RoleBadge role={reply.author_role} turma={reply.author_turma} />
          {reply.is_solution && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold uppercase rounded-full">
              <Icon name="check_circle" className="text-[14px]" /> Solução
            </span>
          )}
          <span className="text-slate-500 text-xs">• {formatRelativeTime(reply.created_at)}</span>
        </div>
        {isEditing ? (
          <div className="mt-3">
            <TextArea rows={3} value={content} onChange={(e) => setContent(e.target.value)}
              className="bg-surface-dark border-surface-border text-white mb-3" />
            <div className="flex gap-2 justify-end">
              <Button type="text" className="text-slate-400" onClick={() => { setIsEditing(false); setContent(reply.content); }}>Cancelar</Button>
              <Button type="primary" loading={loading} className="bg-brand-600 border-none"
                onClick={() => run(async () => { await editReply(reply.id, topicId, content); setIsEditing(false); }, 'Resposta atualizada.')}>
                Salvar
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-slate-300 whitespace-pre-wrap leading-relaxed">{reply.content}</div>
        )}
        <div className="flex flex-wrap items-center gap-1 mt-3">
          {canMarkSolution && (
            <button disabled={loading} onClick={() => run(() => markSolution(reply.id, topicId), 'Marcado como solução. Obrigado a quem ajudou!')}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 min-h-[44px] px-2 rounded-lg">
              <Icon name="task_alt" className="text-sm" /> Esta resposta resolveu
            </button>
          )}
          {canEdit && !isEditing && (
            <button onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-brand-400 min-h-[44px] px-2 rounded-lg">
              <Icon name="edit" className="text-sm" /> Editar
            </button>
          )}
          {canEdit && (
            <button disabled={loading}
              onClick={() => { if (confirm('Apagar esta resposta?')) run(() => deleteReply(reply.id, topicId), 'Resposta apagada.'); }}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-400 min-h-[44px] px-2 rounded-lg">
              <Icon name="delete" className="text-sm" /> Apagar
            </button>
          )}
          {currentUserId !== reply.author_id && <ReportButton targetType="reply" targetId={reply.id} />}
        </div>
      </div>
    </div>
  );
}
