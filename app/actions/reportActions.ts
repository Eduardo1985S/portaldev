"use server";
import { createClient } from '@/lib/supabase/server';
import { requireApproved } from '@/lib/auth';

export async function reportContent(targetType: 'post' | 'comment' | 'topic' | 'reply', targetId: string, reason: string) {
  const profile = await requireApproved();
  const supabase = await createClient();
  const { error } = await supabase!.from('reports').insert({
    reporter_id: profile.id, target_type: targetType, target_id: targetId,
    reason: reason.trim() || 'Conteúdo inadequado',
  });
  if (error) return { error: 'Não foi possível denunciar agora.' };
  return { success: true };
}
