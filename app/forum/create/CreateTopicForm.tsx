"use client";

import React, { useState } from 'react';
import { Button, Input, Select } from 'antd';
import { createTopic } from '@/app/actions/forumActions';
import { CURRICULUM_DATA } from '../../../constants';

const { TextArea } = Input;

export default function CreateTopicForm() {
  const [loading, setLoading] = useState(false);

  return (
    <form action={async (formData) => {
      setLoading(true);
      try {
        await createTopic(formData);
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
            placeholder="Ex: Como configurar o Next.js com Redux?" 
            required
            className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Categoria</label>
          <select 
            name="category"
            required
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
        <label htmlFor="subject_id" className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Disciplina (opcional)</label>
        <select id="subject_id" name="subject_id" className="w-full h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-3 outline-none">
          <option value="">Geral / outra</option>
          {CURRICULUM_DATA.flatMap((m) => m.subjects).map((sub) => (
            <option key={sub.id} value={sub.id}>{sub.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Tags / Tecnologias (Opcional)</label>
        <Input 
          name="tags"
          size="large"
          placeholder="Ex: react native, backend, java" 
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 mb-4"
        />
      </div>
      
      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Conteúdo</label>
        <TextArea 
          name="content"
          rows={8}
          placeholder="Descreva detalhadamente sua postagem..." 
          required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 text-base py-3"
        />
      </div>

      <div className="flex justify-end pt-4 border-t border-surface-border">
        <Button 
          type="primary" 
          htmlType="submit"
          size="large"
          loading={loading}
          className="bg-brand-500 hover:bg-brand-400 text-white font-bold h-12 px-8 rounded-xl border-none shadow-lg shadow-brand-500/20"
        >
          Publicar Tópico
        </Button>
      </div>
    </form>
  );
}
