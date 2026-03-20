"use client";

import { useState, useTransition } from 'react';
import { Button, Input } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { updatePasswordAction } from './actions';

export default function ChangePasswordForm() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem!');
      return;
    }

    if (newPassword.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    startTransition(async () => {
      const res = await updatePasswordAction(newPassword);
      if (res?.error) {
        setError(res.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Nova Senha</label>
        <Input.Password 
          size="large"
          prefix={<LockOutlined className="text-slate-500" />}
          placeholder="Digite a nova senha" 
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          required
          className="bg-surface-dark border-surface-border hover:border-brand-500 focus:border-brand-500 text-slate-50"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">Confirme a Senha</label>
        <Input.Password 
          size="large"
          prefix={<LockOutlined className="text-slate-500" />}
          placeholder="Repita a nova senha" 
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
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
        Salvar Nova Senha
      </Button>
    </form>
  );
}
