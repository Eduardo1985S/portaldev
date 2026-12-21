import { getCurrentProfile } from '@/lib/auth';
import { logoutAction } from '@/app/actions/logoutAction';
import { Icon } from '@/components/Icon';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Aguardando aprovação — PortalDev', robots: { index: false, follow: false } };

export default async function AguardandoPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect('/login');
  if (profile.status === 'aprovado') redirect('/');
  const blocked = profile.status === 'bloqueado';
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl text-center">
        <div className="size-16 mx-auto mb-6 bg-brand-600/15 border border-brand-500/30 rounded-2xl flex items-center justify-center text-brand-400">
          <Icon name={blocked ? 'block' : 'hourglass_top'} className="text-3xl" />
        </div>
        <h1 className="text-2xl font-display font-bold text-white mb-3">
          {blocked ? 'Acesso bloqueado' : 'Cadastro recebido!'}
        </h1>
        <p className="text-slate-400 leading-relaxed">
          {blocked
            ? 'Sua conta foi bloqueada pelo professor. Fale com ele em sala se achar que foi engano.'
            : `Olá, ${profile.nome.split(' ')[0]}! Sua conta está aguardando a aprovação do professor. Assim que ele aprovar e definir sua turma, você entra na rede Dev, no fórum e no material.`}
        </p>
        <form action={logoutAction} className="mt-8">
          <button className="min-h-[44px] px-6 rounded-xl border border-surface-border text-slate-300 font-bold hover:bg-surface-hover focus:outline-none focus:ring-2 focus:ring-brand-500/60">
            Sair
          </button>
        </form>
      </div>
    </div>
  );
}
