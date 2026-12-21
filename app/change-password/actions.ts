"use server";
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function updatePasswordAction(newPassword: string) {
  if (newPassword.length < 8) return { error: 'A senha precisa ter pelo menos 8 caracteres.' };
  const supabase = await createClient();
  if (!supabase) return { error: 'Portal ainda não configurado.' };
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) return { error: 'Não foi possível trocar a senha. Entre de novo e tente outra vez.' };
  redirect('/profile');
}
