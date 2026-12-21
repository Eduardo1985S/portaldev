"use server";
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { requireApproved, requireProfessor } from '@/lib/auth';

export async function getSchedule() {
  await requireApproved();
  const supabase = await createClient();
  const { data } = await supabase!.from('schedule_items')
    .select('*, subject:subjects(nome)')
    .order('data_inicio').limit(200);
  return (data || []).map((s: any) => ({ ...s, subject_name: s.subject?.nome || null }));
}

export async function createScheduleItem(data: {
  titulo: string; descricao?: string; subject_id?: string | null; turma?: string | null;
  data_inicio: string; data_fim?: string | null; tipo: string;
}) {
  const profile = await requireProfessor();
  const supabase = await createClient();
  const { error } = await supabase!.from('schedule_items').insert({
    titulo: data.titulo.trim(), descricao: (data.descricao || '').trim() || null,
    subject_id: data.subject_id || null, turma: data.turma || null,
    data_inicio: data.data_inicio, data_fim: data.data_fim || null,
    tipo: data.tipo, created_by: profile.id,
  });
  if (error) throw new Error('Não foi possível salvar no cronograma.');
  revalidatePath('/cronograma');
  return { success: true };
}

export async function deleteScheduleItem(id: string) {
  await requireProfessor();
  const supabase = await createClient();
  const { error } = await supabase!.from('schedule_items').delete().eq('id', id);
  if (error) throw new Error('Não foi possível apagar o item.');
  revalidatePath('/cronograma');
  return { success: true };
}
