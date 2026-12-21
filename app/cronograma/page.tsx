import { Icon } from '@/components/Icon';
import { requireApproved } from '@/lib/auth';
import { getSchedule } from '@/app/actions/scheduleActions';
import { ScheduleForm, DeleteScheduleButton } from './ScheduleForm';
import { PrevisaoSemanas } from './PrevisaoSemanas';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Cronograma — PortalDev', robots: { index: false, follow: false } };

const TIPO_LABEL: Record<string, string> = { aula: 'Aula', entrega: 'Entrega', prova: 'Prova', evento: 'Evento' };

export default async function CronogramaPage() {
  const profile = await requireApproved();
  const items = await getSchedule();
  const today = new Date(new Date().toDateString());
  const upcoming = items.filter((s: any) => new Date(s.data_fim || s.data_inicio) >= today);
  const past = items.filter((s: any) => new Date(s.data_fim || s.data_inicio) < today).reverse();

  const renderItem = (s: any) => (
    <div key={s.id} className="bg-surface-card border border-surface-border rounded-3xl p-5 flex gap-5 items-start">
      <div className="text-center shrink-0 w-16 bg-surface-dark border border-surface-border rounded-2xl py-3">
        <div className="text-white font-black text-2xl leading-none">{new Date(s.data_inicio + 'T12:00:00').getDate()}</div>
        <div className="text-slate-500 text-[10px] font-bold uppercase mt-1">
          {new Date(s.data_inicio + 'T12:00:00').toLocaleDateString('pt-BR', { month: 'short' })}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-white font-bold">{s.titulo}</h3>
          <span className="px-2 py-0.5 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-bold uppercase rounded-md">
            {TIPO_LABEL[s.tipo] || s.tipo}
          </span>
          {s.turma && <span className="text-slate-500 text-xs font-bold">{s.turma}</span>}
        </div>
        <p className="text-slate-500 text-sm mt-1">
          {new Date(s.data_inicio + 'T12:00:00').toLocaleDateString('pt-BR')}
          {s.data_fim && s.data_fim !== s.data_inicio ? ` até ${new Date(s.data_fim + 'T12:00:00').toLocaleDateString('pt-BR')}` : ''}
          {s.subject_name ? ` • ${s.subject_name}` : ''}
        </p>
        {s.descricao && <p className="text-slate-400 text-sm mt-2">{s.descricao}</p>}
      </div>
      {profile.role === 'professor' && <DeleteScheduleButton id={s.id} />}
    </div>
  );

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black text-white font-display flex items-center gap-3 mb-3">
        <Icon name="calendar_month" className="text-brand-500 text-4xl" /> Cronograma previsto
      </h1>
      <p className="text-slate-400 mb-10">A previsão das 20 semanas de cada unidade e as datas confirmadas de aulas, entregas, provas e eventos. O professor mantém as datas atualizadas.</p>
      <PrevisaoSemanas />
      {profile.role === 'professor' && <div className="mb-10"><ScheduleForm /></div>}
      <h2 className="text-white text-xl font-bold mb-5">Próximas datas</h2>
      {upcoming.length === 0 ? (
        <div className="border border-dashed border-surface-border rounded-3xl p-10 text-center text-slate-400 mb-10">
          Nenhuma data prevista cadastrada ainda.
        </div>
      ) : <div className="space-y-4 mb-12">{upcoming.map(renderItem)}</div>}
      {past.length > 0 && (
        <>
          <h2 className="text-slate-400 text-xl font-bold mb-5">Já passou</h2>
          <div className="space-y-4 opacity-60">{past.map(renderItem)}</div>
        </>
      )}
    </main>
  );
}
