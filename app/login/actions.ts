"use server";

import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function authenticate(matricula: string, pass: string) {
  const user = await login(matricula, pass);
  
  if (!user) {
    return { error: 'Matrícula ou senha inválidos.' };
  }

  // Redireciona de acordo com o estado de senha
  if (user.mustChangePassword) {
    redirect('/change-password');
  } else {
    redirect('/');
  }
}
