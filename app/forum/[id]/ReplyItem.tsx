"use client";

import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { Icon } from '@/components/Icon';
import { formatRelativeTime } from '@/lib/formatters';
import { editReply } from '@/app/actions/forumActions';

const { TextArea } = Input;

export default function ReplyItem({ reply, currentUserId, isAdmin, topicId }: { reply: any, currentUserId: number, isAdmin: boolean, topicId: number }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(reply.content);
  const [loading, setLoading] = useState(false);

  const canEdit = currentUserId === reply.author_id || isAdmin;

  const handleSave = async () => {
    if (!content.trim()) return message.error('Resposta não pode estar vazia.');
    setLoading(true);
    try {
      await editReply(reply.id, topicId, content);
      setIsEditing(false);
      message.success('Resposta atualizada com sucesso!');
    } catch (err: any) {
      message.error(err.message || 'Erro ao atualizar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-card border border-surface-border p-6 rounded-2xl flex gap-4 sm:gap-6 relative group">
      <div className="size-10 shrink-0 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
        {reply.author_name.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">{reply.author_name}</span>
            <span className="text-slate-500 text-xs font-medium">
              • {formatRelativeTime(reply.created_at)}
            </span>
          </div>
          
          {canEdit && !isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-brand-500 p-1 flex items-center gap-1 text-xs font-bold uppercase rounded-md"
            >
              <Icon name="edit" className="text-[16px]" /> Editar
            </button>
          )}
        </div>
        
        {isEditing ? (
          <div className="mt-3">
            <TextArea 
              rows={3} 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-surface-dark border-surface-border text-white placeholder-slate-500 mb-3"
            />
            <div className="flex items-center gap-2 justify-end">
              <Button type="text" className="text-slate-400 hover:text-white" onClick={() => { setIsEditing(false); setContent(reply.content); }}>
                Cancelar
              </Button>
              <Button type="primary" loading={loading} onClick={handleSave} className="bg-brand-500">
                Salvar
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-slate-300 whitespace-pre-wrap leading-relaxed mt-1">
            {reply.content}
          </div>
        )}
      </div>
    </div>
  );
}
