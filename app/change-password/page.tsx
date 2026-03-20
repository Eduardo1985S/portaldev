import ChangePasswordForm from './ChangePasswordForm';

export default function ChangePasswordPage() {
  return (
    <div className="min-h-screen bg-surface-dark flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-2xl border border-amber-500/30 p-8 shadow-xl shadow-amber-500/10">
        <h1 className="text-2xl font-display font-bold text-slate-50 text-center mb-2">
          Atualização de Senha
        </h1>
        <p className="text-amber-400 text-center mb-8 font-medium">
          Para a sua segurança, você deve criar uma nova senha de acesso antes de continuar.
        </p>
        
        <ChangePasswordForm />
      </div>
    </div>
  );
}
