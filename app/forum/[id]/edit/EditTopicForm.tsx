"use client";

import React, { useState } from 'react';
import { Button, Input } from 'antd';
import { editTopic } from '@/app/actions/forumActions';

const { TextArea } = Input;

export default function EditTopicForm({ topic }: { topic: any }) {
  const [loading, setLoading] = useState(false);

  return (
    <form action={async (formData) => {
      setLoading(true);
      try {
        await editTopic(topic.id, formData);
      } finally {
        setLoading(false);
      }
    }} className="space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Título do Tópico</label>
          <Input 
            name="title"
            size="large"
            defaultValue={topic.title}
            required
            className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Categoria</label>
          <select 
            name="category"
            required
            defaultValue={topic.category}
            className="w-full h-10 bg-surface-dark border border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 rounded-lg px-3 outline-none transition-colors"
          >
            <option value="Dúvida">Dúvida</option>
            <option value="Projeto">Projeto Destaque</option>
            <option value="Carreira">Carreira / Vagas</option>
            <option value="Off-Topic">Off-Topic</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Tags / Tecnologias (Opcional)</label>
        <Input 
          name="tags"
          size="large"
          defaultValue={topic.tags}
          placeholder="Ex: react native, backend, java" 
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 mb-4"
        />
      </div>
      
      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Conteúdo</label>
        <TextArea 
          name="content"
          rows={8}
          defaultValue={topic.content}
          required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 text-base py-3"
        />
      </div>

      <div className="flex justify-end pt-4 border-t border-surface-border gap-4">
        <Button 
          type="primary" 
          htmlType="submit"
          size="large"
          loading={loading}
          className="bg-brand-500 hover:bg-brand-400 text-white font-bold h-12 px-8 rounded-xl border-none shadow-lg shadow-brand-500/20"
        >
          Salvar Alterações
        </Button>
      </div>
    </form>
  );
}
