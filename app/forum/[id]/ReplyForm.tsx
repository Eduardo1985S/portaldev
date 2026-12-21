"use client";

import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createReply } from '@/app/actions/forumActions';

const { TextArea } = Input;

export default function ReplyForm({ topicId }: { topicId: string }) {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  const handleSubmit = async () => {
    if (!content || content.trim().length === 0) {
      message.error("Sua resposta não pode estar vazia.");
      return;
    }

    setLoading(true);
    try {
      await createReply(topicId, content);
      setContent('');
      message.success("Resposta enviada com sucesso!");
    } catch (error: any) {
      message.error(error.message || "Ocorreu um erro ao responder.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-dark border p-6 rounded-2xl border-surface-border">
      <h3 className="text-white font-bold text-xl mb-4">Adicionar Resposta</h3>
      <TextArea 
        rows={4} 
        placeholder="Escreva sua resposta de forma clara e objetiva para ajudar a comunidade..."
        className="bg-surface-card border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 mb-4 py-3"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="flex justify-end">
        <Button 
          type="primary" 
          size="large"
          loading={loading}
          onClick={handleSubmit}
          className="bg-brand-500 hover:bg-brand-400 text-white font-bold h-12 px-8 rounded-xl border-none shadow-lg shadow-brand-500/20"
        >
          Enviar Resposta
        </Button>
      </div>
    </div>
  );
}
