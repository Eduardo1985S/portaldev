"use client";

import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createDevlifePost } from '@/app/actions/devlifeActions';
import { useRouter } from 'next/navigation';

const { TextArea } = Input;

export default function CreatePostForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  return (
    <form action={async (formData) => {
      setLoading(true);
      try {
        const imageUrl = formData.get('image_url') as string;
        const caption = formData.get('caption') as string;
        
        const newId = await createDevlifePost(imageUrl, caption);
        message.success('Postagem publicada!');
        router.push(`/devlife/${newId}`);
      } catch (err: any) {
        message.error(err.message || 'Erro ao postar');
      } finally {
        setLoading(false);
      }
    }} className="space-y-6">
      
      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">URL da Imagem *</label>
        <p className="text-xs text-slate-500 mb-3">Cole o link direto da imagem (Imgur, GitHub, etc). Não suporta envio de arquivos diretos (ainda).</p>
        <Input 
          name="image_url"
          size="large"
          type="url"
          required
          placeholder="https://exemplo.com/sua-imagem.png"
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600"
        />
      </div>
      
      <div>
        <label className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">Legenda</label>
        <TextArea 
          name="caption"
          rows={4}
          placeholder="Conte sobre sua postagem..."
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 placeholder-slate-600 text-base"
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
          Postar no DevLife
        </Button>
      </div>
    </form>
  );
}
