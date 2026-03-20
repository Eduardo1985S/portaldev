"use client";

import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createDevlifeComment } from '@/app/actions/devlifeActions';

const { TextArea } = Input;

export default function CommentForm({ postId }: { postId: number }) {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
      await createDevlifeComment(postId, content);
      setContent('');
      message.success('Comentário enviado!');
    } catch (err: any) {
      message.error(err.message || 'Erro ao enviar comentário.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8">
      <TextArea 
        rows={3}
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Adicione um comentário..."
        className="bg-surface-dark border-surface-border text-white placeholder-slate-500 py-3 text-base mb-3 hover:border-brand-500 focus:border-brand-500"
      />
      <div className="flex justify-end">
        <Button 
          type="primary" 
          onClick={handleSubmit} 
          loading={loading}
          disabled={!content.trim()}
          className="bg-brand-500 hover:bg-brand-400 border-none font-bold"
        >
          Enviar
        </Button>
      </div>
    </div>
  );
}
