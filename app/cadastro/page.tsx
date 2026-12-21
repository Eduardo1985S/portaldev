"use client";
import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Button, Input } from 'antd';
import { signUp } from '../login/actions';

export default function CadastroPage() {
  const [error, setError] = useState('');
  const [pending, start] = useTransition();
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">D</div>
        </div>
        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">Criar conta</h1>
        <p className="text-slate-400 text-center mb-8 text-sm leading-relaxed">
          Comunidade fechada do curso. Você indica quem é, e depois do cadastro o professor
          aprova sua conta e confirma se você entra como aluno, ex-aluno ou professor.
        </p>
        <form className="space-y-4" onSubmit={(e) => {
          e.preventDefault(); setError('');
          const fd = new FormData(e.currentTarget);
          start(async () => {
            const res = await signUp({
              nome: String(fd.get('nome')), email: String(fd.get('email')),
              password: String(fd.get('password')), turma: String(fd.get('turma')),
              tipo: String(fd.get('tipo')),
            });
            if (res?.error) setError(res.error);
          });
        }}>
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-slate-300 mb-1">Nome completo</label>
            <Input id="nome" name="nome" size="large" required autoComplete="name" placeholder="Seu nome"
              className="bg-surface-dark border-surface-border text-slate-50" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">E-mail</label>
            <Input id="email" name="email" type="email" size="large" required autoComplete="email" placeholder="voce@email.com"
              className="bg-surface-dark border-surface-border text-slate-50" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1">Senha (mínimo 8 caracteres)</label>
            <Input.Password id="password" name="password" size="large" required autoComplete="new-password"
              className="bg-surface-dark border-surface-border text-slate-50" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tipo" className="block text-sm font-medium text-slate-300 mb-1">Eu sou</label>
              <select id="tipo" name="tipo" className="w-full h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-3">
                <option value="aluno">Aluno</option>
                <option value="ex_aluno">Ex-aluno</option>
                <option value="professor">Professor</option>
              </select>
            </div>
            <div>
              <label htmlFor="turma" className="block text-sm font-medium text-slate-300 mb-1">Turma</label>
              <Input id="turma" name="turma" size="large" placeholder="Ex.: 1TDS1"
                className="bg-surface-dark border-surface-border text-slate-50" />
            </div>
          </div>
          {error && <div role="alert" className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">{error}</div>}
          <Button type="primary" htmlType="submit" size="large" block loading={pending}
            className="bg-brand-600 hover:bg-brand-500 text-white font-bold h-12 rounded-xl border-none">
            Cadastrar e aguardar aprovação
          </Button>
          <p className="text-center text-sm text-slate-400">
            Já tem conta? <Link href="/login" className="text-brand-400 font-bold hover:underline">Entrar</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
