"use client";

import { useState, useTransition } from 'react';
import { Button, Input } from 'antd';
import { UserOutlined, LockOutlined, SwapOutlined } from '@ant-design/icons';
import { authenticate } from './actions';

export default function LoginForm() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    setIsAdmin(!isAdmin);
    setMatricula('');
    setPassword('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    startTransition(async () => {
      const res = await authenticate(matricula, password);
      if (res?.error) {
        setError(res.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          {isAdmin ? 'Usuário' : 'Matrícula'}
        </label>
        <Input 
          size="large"
          prefix={<UserOutlined className="text-slate-500" />}
          placeholder={isAdmin ? 'nome.sobrenome' : 'Digite sua matrícula. Ex: 12345'}
          value={matricula}
          onChange={e => setMatricula(e.target.value)}
          required
          inputMode={isAdmin ? 'text' : 'numeric'}
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Senha</label>
        <Input.Password 
          size="large"
          prefix={<LockOutlined className="text-slate-500" />}
          placeholder="Digite sua senha" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50"
        />
      </div>
      
      {error && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
          {error}
        </div>
      )}

      <Button 
        type="primary" 
        htmlType="submit"
        size="large"
        block 
        loading={isPending}
        className="mt-6 bg-brand-500 hover:bg-brand-600 text-white font-medium border-0 h-12 rounded-xl text-base"
      >
        Entrar na Plataforma
      </Button>

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={handleToggle}
          className="text-sm text-slate-400 hover:text-brand-400 transition-colors inline-flex items-center gap-1.5"
        >
          <SwapOutlined />
          {isAdmin ? 'Sou aluno' : 'Não sou aluno'}
        </button>
      </div>
    </form>
  );
}
