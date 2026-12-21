import LoginForm from './LoginForm';

export const metadata = { title: 'Entrar — PortalDev', robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-card rounded-3xl border border-surface-border p-8 shadow-xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-brand-600/20">D</div>
        </div>
        <h1 className="text-2xl font-display font-bold text-white text-center mb-2">Bem-vindo ao PortalDev</h1>
        <p className="text-slate-400 text-center mb-8 text-sm">
          Rede Dev, fórum, material e cronograma do curso — para alunos, ex-alunos e professores.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
