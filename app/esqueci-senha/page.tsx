"use client";
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Button, Input } from 'antd';
import { MailOutlined } from '@ant-design/icons';
import { createClient } from '@/lib/supabase/client';
import { isRateLimitError, RATE_LIMIT_MESSAGE } from '@/lib/authErrors';

export default function EsqueciSenhaPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [pending, start] = useTransition();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-brand-600/20">D</div>
        </div>
        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">Esqueci minha senha</h1>
        <p className="text-slate-400 text-center mb-8 text-sm leading-relaxed">
          Informe o e-mail do seu cadastro. Se houver uma conta com esse e-mail,
          você recebe um link para criar uma nova senha.
        </p>
        {sent ? (
          <div className="space-y-4">
            <div role="status" className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm text-center leading-relaxed">
              Se houver uma conta com esse e-mail, o link de recuperação foi enviado.
              Confira sua caixa de entrada e também o spam. O link vale por tempo limitado.
            </div>
            <p className="text-center text-sm text-slate-400">
              Lembrou a senha? <Link href="/login" className="text-brand-400 font-bold hover:underline">Entrar</Link>
            </p>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault(); setError('');
            start(async () => {
              const supabase = createClient();
              if (!supabase) { setError('Portal ainda não configurado. Fale com o professor.'); return; }
              // Resposta neutra: não revela se o e-mail tem conta.
              // Só o limite de envios é avisado, pois não revela nada.
              const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
                redirectTo: `${window.location.origin}/redefinir-senha`,
              });
              if (isRateLimitError(resetError)) { setError(RATE_LIMIT_MESSAGE); return; }
              setSent(true);
            });
          }}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">E-mail</label>
              <Input id="email" size="large" type="email" autoComplete="email"
                prefix={<MailOutlined className="text-slate-500" />}
                placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
            </div>
            {error && <div role="alert" className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
            <Button type="primary" htmlType="submit" size="large" block loading={pending}
              className="bg-brand-600 hover:bg-brand-500 text-white font-bold border-none h-12 rounded-xl text-base">
              Enviar link de recuperação
            </Button>
            <p className="text-center text-sm text-slate-400 pt-2">
              Lembrou a senha? <Link href="/login" className="text-brand-400 font-bold hover:underline">Entrar</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
