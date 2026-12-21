import { Icon } from '@/components/Icon';

export const metadata = { title: 'Configuração pendente — PortalDev', robots: { index: false, follow: false } };

export default function ConfiguracaoPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl text-center">
        <div className="size-16 mx-auto mb-6 bg-brand-600 rounded-2xl flex items-center justify-center text-white">
          <Icon name="terminal" className="text-3xl" />
        </div>
        <h1 className="text-2xl font-display font-bold text-white mb-3">Portal quase pronto</h1>
        <p className="text-slate-400 leading-relaxed">
          A comunidade do PortalDev está sendo preparada pelo professor.
          Volte em breve para entrar com sua conta de aluno, ex-aluno ou professor.
        </p>
        <p className="text-slate-500 text-sm mt-6">
          Professor: falta colar <code className="text-brand-400">NEXT_PUBLIC_SUPABASE_URL</code> e{' '}
          <code className="text-brand-400">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> nas variáveis da Vercel
          e rodar <code className="text-brand-400">supabase/schema.sql</code>. Passo a passo no README.
        </p>
      </div>
    </div>
  );
}
