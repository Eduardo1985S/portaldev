"use server";

import { changePassword, getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function updatePasswordAction(newPassword: string) {
  const session = await getSession();
  
  if (!session || !session.user) {
    return { error: 'Sessão expirada. Faça login novamente.' };
  }

  try {
    await changePassword(session.user.matricula, newPassword);
  } catch (err) {
    return { error: 'Ocorreu um erro ao atualizar a senha.' };
  }

  // Redireciona para home (dashboard) após sucesso
  redirect('/');
}
