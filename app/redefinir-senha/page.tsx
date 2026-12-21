"use client";
import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button, Input } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { createClient } from '@/lib/supabase/client';

type Estado = 'verificando' | 'pronto' | 'invalido' | 'sucesso';

export default function RedefinirSenhaPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>('verificando');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [pending, start] = useTransition();

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) { setEstado('invalido'); return; }
    let ativo = true;

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!ativo) return;
      if (event === 'PASSWORD_RECOVERY' || session) setEstado((e) => (e === 'sucesso' ? e : 'pronto'));
    });

    (async () => {
      const url = new URL(window.location.href);
      const hash = new URLSearchParams(url.hash.replace(/^#/, ''));
      if (url.searchParams.get('error') || hash.get('error')) {
        if (ativo) setEstado('invalido');
        return;
      }
      // Fluxo PKCE: o link do e-mail volta com ?code= para trocar pela sessão.
      const code = url.searchParams.get('code');
      if (code) {
        const { error: trocaErro } = await supabase.auth.exchangeCodeForSession(code);
        if (!ativo) return;
        setEstado(trocaErro ? 'invalido' : 'pronto');
        return;
      }
      // Fluxo implícito (tokens no hash) ou sessão já presente: o cliente
      // detecta e emite PASSWORD_RECOVERY; aqui só confirmamos a sessão.
      const { data: { session } } = await supabase.auth.getSession();
      if (!ativo) return;
      if (session) { setEstado('pronto'); return; }
      // Sem código nem sessão: espera um instante pelo evento do hash.
      setTimeout(async () => {
        if (!ativo) return;
        const { data: { session: depois } } = await supabase.auth.getSession();
        if (ativo) setEstado((e) => (e === 'verificando' ? (depois ? 'pronto' : 'invalido') : e));
      }, 1500);
    })();

    return () => { ativo = false; listener.subscription.unsubscribe(); };
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-brand-600/20">D</div>
        </div>
        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">Criar nova senha</h1>

        {estado === 'verificando' && (
          <p className="text-slate-400 text-center text-sm py-6">Conferindo o link de recuperação…</p>
        )}

        {estado === 'invalido' && (
          <div className="space-y-4">
            <div role="alert" className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center leading-relaxed">
              Este link de recuperação expirou ou já foi usado. Peça um novo link
              e abra o e-mail mais recente que você receber.
            </div>
            <Link href="/esqueci-senha">
              <Button type="primary" size="large" block
                className="bg-brand-600 hover:bg-brand-500 text-white font-bold border-none h-12 rounded-xl text-base">
                Pedir novo link
              </Button>
            </Link>
            <p className="text-center text-sm text-slate-400">
              Já tem a senha? <Link href="/login" className="text-brand-400 font-bold hover:underline">Entrar</Link>
            </p>
          </div>
        )}

        {estado === 'sucesso' && (
          <div className="space-y-4">
            <div role="status" className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm text-center leading-relaxed">
              Senha alterada com sucesso. Você já pode entrar no PortalDev.
            </div>
            <Button type="primary" size="large" block onClick={() => router.push('/')}
              className="bg-brand-600 hover:bg-brand-500 text-white font-bold border-none h-12 rounded-xl text-base">
              Ir para o portal
            </Button>
          </div>
        )}

        {estado === 'pronto' && (
          <>
            <p className="text-slate-400 text-center mb-8 text-sm leading-relaxed">
              Escolha uma nova senha para a sua conta, com pelo menos 8 caracteres.
            </p>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault(); setError('');
              if (password.length < 8) { setError('A senha precisa ter pelo menos 8 caracteres.'); return; }
              if (password !== confirm) { setError('As senhas não conferem. Digite a mesma senha nos dois campos.'); return; }
              start(async () => {
                const supabase = createClient();
                if (!supabase) { setError('Portal ainda não configurado. Fale com o professor.'); return; }
                const { error: updateErro } = await supabase.auth.updateUser({ password });
                if (updateErro) {
                  setError('Não foi possível alterar a senha. O link pode ter expirado: peça um novo em "Esqueci minha senha".');
                  return;
                }
                setEstado('sucesso');
              });
            }}>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1">Nova senha (mínimo 8 caracteres)</label>
                <Input.Password id="password" size="large" autoComplete="new-password"
                  prefix={<LockOutlined className="text-slate-500" />}
                  placeholder="Digite a nova senha" value={password} onChange={(e) => setPassword(e.target.value)} required
                  className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
              </div>
              <div>
                <label htmlFor="confirm" className="block text-sm font-medium text-slate-300 mb-1">Repita a nova senha</label>
                <Input.Password id="confirm" size="large" autoComplete="new-password"
                  prefix={<LockOutlined className="text-slate-500" />}
                  placeholder="Repita a nova senha" value={confirm} onChange={(e) => setConfirm(e.target.value)} required
                  className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
              </div>
              {error && <div role="alert" className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
              <Button type="primary" htmlType="submit" size="large" block loading={pending}
                className="bg-brand-600 hover:bg-brand-500 text-white font-bold border-none h-12 rounded-xl text-base">
                Salvar nova senha
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
