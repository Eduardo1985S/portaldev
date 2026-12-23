"use client";
import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createDevlifePost } from '@/app/actions/devlifeActions';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { compressPhoto } from '@/lib/imageCompress';
import { formatBytes } from '@/lib/format';

const { TextArea } = Input;

export default function CreatePostForm() {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [photoInfo, setPhotoInfo] = useState('');
  const router = useRouter();

  return (
    <form className="space-y-6" onSubmit={async (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const caption = String(fd.get('caption') || '').trim();
      let imageRef = String(fd.get('image_url') || '').trim();
      if (!caption && !imageRef && !file) { message.error('Escreva algo ou adicione uma foto.'); return; }
      setLoading(true);
      try {
        if (file) {
          // Até 30 MB entram; antes de subir, reduz p/ máx. 1920px e AVIF
          // (WebP/JPEG se o navegador não codificar AVIF), poupando o banco.
          const compressed = await compressPhoto(file);
          setPhotoInfo(`Foto otimizada: ${formatBytes(compressed.originalBytes)} → ${formatBytes(compressed.file.size)} (${compressed.format}, ${compressed.width}×${compressed.height})`);
          const supabase = createClient();
          if (!supabase) throw new Error('Portal ainda não configurado.');
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) throw new Error('Entre de novo para postar.');
          const ext = compressed.file.name.split('.').pop()?.toLowerCase() || 'avif';
          const path = `${user.id}/${Date.now()}.${ext}`;
          const { error } = await supabase.storage.from('devlife').upload(path, compressed.file, { contentType: compressed.file.type });
          if (error) throw new Error('Não foi possível enviar a foto. Se o erro continuar, avise o professor (pode faltar a migração do bucket).');
          imageRef = path;
        }
        const newId = await createDevlifePost(imageRef, caption);
        message.success('Post publicado na Rede Dev!');
        router.push(`/devlife/${newId}`);
      } catch (err: any) {
        message.error(err.message || 'Erro ao postar.');
      } finally { setLoading(false); }
    }}>
      <div>
        <label htmlFor="caption" className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">
          O que você está construindo?
        </label>
        <TextArea id="caption" name="caption" rows={4} maxLength={1000} showCount
          placeholder="Conte do projeto, do setup, da conquista… #devlife"
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50 text-base" />
      </div>
      <div>
        <label htmlFor="foto" className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">
          Foto (opcional, até 30 MB)
        </label>
        <input id="foto" type="file" accept="image/*"
          onChange={(e) => { setFile(e.target.files?.[0] || null); setPhotoInfo(''); }}
          className="block w-full text-sm text-slate-300 file:mr-4 file:min-h-[44px] file:px-4 file:rounded-xl file:border file:border-surface-border file:bg-surface-dark file:text-white file:font-bold" />
        <p className="text-xs text-slate-500 mt-2">A foto é reduzida para no máximo 1920 px e convertida para AVIF antes de enviar (WebP/JPEG se o navegador não suportar AVIF), para poupar espaço. Fica só para a comunidade aprovada. Sem foto de outras pessoas sem permissão.</p>
        {photoInfo && <p className="text-xs text-emerald-400 mt-2">{photoInfo}</p>}
      </div>
      <div>
        <label htmlFor="image_url" className="block text-sm font-bold text-slate-300 mb-2 uppercase tracking-wide">
          Ou link de imagem (opcional)
        </label>
        <Input id="image_url" name="image_url" size="large" type="url" placeholder="https://…"
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
      </div>
      <div className="flex justify-end pt-4 border-t border-surface-border">
        <Button type="primary" htmlType="submit" size="large" loading={loading}
          className="bg-brand-600 hover:bg-brand-500 text-white font-bold h-12 px-8 rounded-xl border-none shadow-lg shadow-brand-600/20">
          Postar na Rede Dev
        </Button>
      </div>
    </form>
  );
}
