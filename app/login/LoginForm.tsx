"use client";
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Button, Input } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { authenticate } from './actions';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();
  return (
    <form className="space-y-4" onSubmit={(e) => {
      e.preventDefault(); setError('');
      startTransition(async () => {
        const res = await authenticate(email, password);
        if (res?.error) setError(res.error);
      });
    }}>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">E-mail</label>
        <Input id="email" size="large" type="email" autoComplete="email"
          prefix={<MailOutlined className="text-slate-500" />}
          placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1">Senha</label>
        <Input.Password id="password" size="large" autoComplete="current-password"
          prefix={<LockOutlined className="text-slate-500" />}
          placeholder="Digite sua senha" value={password} onChange={(e) => setPassword(e.target.value)} required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50" />
      </div>
      <p className="text-right text-sm -mt-1">
        <Link href="/esqueci-senha" className="text-brand-400 font-bold hover:underline">Esqueci minha senha</Link>
      </p>
      {error && <div role="alert" className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
      <Button type="primary" htmlType="submit" size="large" block loading={isPending}
        className="mt-2 bg-brand-600 hover:bg-brand-500 text-white font-bold border-none h-12 rounded-xl text-base">
        Entrar na comunidade
      </Button>
      <p className="text-center text-sm text-slate-400 pt-2">
        Ainda não tem conta? <Link href="/cadastro" className="text-brand-400 font-bold hover:underline">Cadastre-se</Link>
        <span className="block text-xs text-slate-500 mt-1">O professor aprova cada cadastro.</span>
      </p>
    </form>
  );
}
