"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireApproved, requireProfessor } from '@/lib/auth';
import { attachAuthors } from '@/lib/authors';

function mapMaterial(m: any) {
  if (!m) return null;
  return {
    id: m.id,
    title: m.titulo,
    description: m.descricao || '',
    category: m.subject_id || 'geral',
    type: m.tipo === 'video' ? 'Video' : m.tipo === 'lab' ? 'Lab' : 'Material',
    tipo: m.tipo,
    level: 'Iniciante',
    duration: m.semana ? `Semana ${m.semana}` : m.semestre ? `${m.semestre}º semestre` : '',
    link: m.url || '',
    thumbnail: '',
    semestre: m.semestre, semana: m.semana,
    author: { name: m.author?.nome || 'Professor', avatar: m.author?.github ? `https://github.com/${m.author.github}.png` : '', role: 'Professor' },
    fromDb: true, createdAt: m.created_at,
  };
}

export async function createResource(data: {
  title: string; description: string; category: string; type: string;
  level?: string; duration?: string; link?: string; thumbnail?: string;
  semestre?: number | null; semana?: number | null;
}) {
  const profile = await requireProfessor();
  const supabase = await createClient();
  const tipo = data.type === 'Video' ? 'video' : data.type === 'Lab' ? 'lab' : 'material';
  const { data: row, error } = await supabase!.from('materials').insert({
    titulo: data.title.trim(), descricao: data.description.trim(),
    subject_id: data.category || null, tipo, url: (data.link || '').trim(),
    semestre: data.semestre ?? null, semana: data.semana ?? null, created_by: profile.id,
  }).select('id').single();
  if (error) throw new Error('Não foi possível cadastrar o material.');
  revalidatePath('/resources');
  return { success: true, id: row.id };
}

export async function getDbResources() {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('materials').select('*')
    .order('semestre').order('semana').order('created_at', { ascending: false });
  return (await attachAuthors(supabase, data || [], 'created_by')).map(mapMaterial);
}

export async function getResourceById(id: string) {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('materials').select('*').eq('id', id).single();
  return data ? mapMaterial((await attachAuthors(supabase, [data], 'created_by'))[0]) : null;
}

export async function deleteResource(id: string) {
  await requireProfessor();
  const supabase = await createClient();
  const { error } = await supabase!.from('materials').delete().eq('id', id);
  if (error) throw new Error('Não foi possível apagar o material.');
  revalidatePath('/resources');
}
