import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import CreateTopicForm from './CreateTopicForm';

export default function CreateTopicPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/forum" className="text-slate-400 hover:text-white flex items-center gap-2 font-medium mb-8 w-fit transition-colors">
        <Icon name="arrow_back" /> Voltar para lista de tópicos
      </Link>
      
      <div className="bg-surface-card border border-surface-border rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Criar Novo Tópico</h2>
          <p className="text-slate-400">Escreva sua dúvida, ideia ou compartilhe algo com todos os alunos.</p>
        </div>
        
        <CreateTopicForm />
      </div>
    </div>
  );
}
