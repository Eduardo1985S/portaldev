import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Button, Input } from 'antd';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-surface-dark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-2xl border border-surface-border p-8 shadow-xl">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-brand-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-brand-500/20">
            D
          </div>
        </div>
        <h1 className="text-2xl font-display font-bold text-slate-50 text-center mb-2">
          Bem-vindo ao DevHub
        </h1>
        <p className="text-slate-400 text-center mb-8">
          Faça login com a sua matrícula para acessar as turmas
        </p>
        
        <LoginForm />
      </div>
    </div>
  );
}
