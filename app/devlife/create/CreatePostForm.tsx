"use client";
import React, { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createDevlifePost } from '@/app/actions/devlifeActions';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

const { TextArea } = Input;
const MAX_BYTES = 5 * 1024 * 1024;

export default function CreatePostForm() {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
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
          if (file.size > MAX_BYTES) throw new Error('A foto precisa ter no máximo 5 MB.');
          if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) throw new Error('Use imagem JPG, PNG, WebP ou GIF.');
          const supabase = createClient();
          if (!supabase) throw new Error('Portal ainda não configurado.');
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) throw new Error('Entre de novo para postar.');
          const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
          const path = `${user.id}/${Date.now()}.${ext}`;
          const { error } = await supabase.storage.from('devlife').upload(path, file, { contentType: file.type });
          if (error) throw new Error('Não foi possível enviar a foto.');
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
          Foto (opcional, até 5 MB)
        </label>
        <input id="foto" type="file" accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full text-sm text-slate-300 file:mr-4 file:min-h-[44px] file:px-4 file:rounded-xl file:border file:border-surface-border file:bg-surface-dark file:text-white file:font-bold" />
        <p className="text-xs text-slate-500 mt-2">A foto fica só para a comunidade aprovada. Sem foto de outras pessoas sem permissão.</p>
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
