import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import CreatePostForm from './CreatePostForm';

export default function CreateDevLifeRoute() {
  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/devlife" className="text-slate-400 hover:text-white flex items-center gap-2 font-medium mb-8 w-fit transition-colors">
        <Icon name="arrow_back" /> Voltar para o feed
      </Link>
      
      <div className="bg-surface-card border border-surface-border rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="mb-8 border-b border-surface-border pb-6">
          <h2 className="text-3xl font-bold text-white mb-2 font-display">
             Nova Postagem
          </h2>
          <p className="text-slate-400">Compartilhe uma imagem do seu setup, seu código novo, ou conquista.</p>
        </div>
        
        <CreatePostForm />
      </div>
    </div>
  );
}
