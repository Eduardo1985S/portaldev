"use server";
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { loginErrorMessage, signUpErrorMessage } from '@/lib/authErrors';

export async function authenticate(email: string, password: string) {
  if (!isSupabaseConfigured) return { error: 'Portal ainda não configurado. Fale com o professor.' };
  const supabase = await createClient();
  if (!supabase) return { error: 'Portal ainda não configurado.' };
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) return { error: loginErrorMessage(error) };
  redirect('/');
}

export async function signUp(data: { nome: string; email: string; password: string; turma: string; tipo: string }) {
  if (!isSupabaseConfigured) return { error: 'Portal ainda não configurado. Fale com o professor.' };
  if (data.password.length < 8) return { error: 'A senha precisa ter pelo menos 8 caracteres.' };
  const supabase = await createClient();
  if (!supabase) return { error: 'Portal ainda não configurado.' };
  const { error } = await supabase.auth.signUp({
    email: data.email.trim(),
    password: data.password,
    options: { data: { nome: data.nome.trim(), turma: data.turma.trim(), tipo_pretendido: data.tipo } },
  });
  if (error) return { error: signUpErrorMessage(error) };
  redirect('/aguardando');
}
