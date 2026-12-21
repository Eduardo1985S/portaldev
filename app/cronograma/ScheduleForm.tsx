"use client";
import { useState } from 'react';
import { Button, Input, message } from 'antd';
import { createScheduleItem, deleteScheduleItem } from '@/app/actions/scheduleActions';
import { CURRICULUM_DATA } from '../../constants';

export function ScheduleForm() {
  const [loading, setLoading] = useState(false);
  const subjects = CURRICULUM_DATA.flatMap((m) => m.subjects);
  return (
    <form className="bg-surface-card border border-surface-border rounded-3xl p-6 space-y-4" onSubmit={async (e) => {
      e.preventDefault(); setLoading(true);
      const fd = new FormData(e.currentTarget);
      try {
        await createScheduleItem({
          titulo: String(fd.get('titulo')), descricao: String(fd.get('descricao') || ''),
          subject_id: String(fd.get('subject_id') || '') || null,
          turma: String(fd.get('turma') || '') || null,
          data_inicio: String(fd.get('data_inicio')),
          data_fim: String(fd.get('data_fim') || '') || null,
          tipo: String(fd.get('tipo')),
        });
        message.success('Data adicionada ao cronograma.');
        (e.target as HTMLFormElement).reset();
      } catch (err: any) { message.error(err.message || 'Erro ao salvar.'); }
      setLoading(false);
    }}>
      <h2 className="text-white font-bold text-lg">Adicionar data (professor)</h2>
      <div>
        <label htmlFor="titulo" className="block text-sm font-medium text-slate-300 mb-1">Título</label>
        <Input id="titulo" name="titulo" required size="large" placeholder="Ex.: Entrega do projeto Back-End"
          className="bg-surface-dark border-surface-border text-slate-50" />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="data_inicio" className="block text-sm font-medium text-slate-300 mb-1">Data</label>
          <Input id="data_inicio" name="data_inicio" type="date" required size="large"
            className="bg-surface-dark border-surface-border text-slate-50" />
        </div>
        <div>
          <label htmlFor="data_fim" className="block text-sm font-medium text-slate-300 mb-1">Até (opcional)</label>
          <Input id="data_fim" name="data_fim" type="date" size="large"
            className="bg-surface-dark border-surface-border text-slate-50" />
        </div>
        <div>
          <label htmlFor="tipo" className="block text-sm font-medium text-slate-300 mb-1">Tipo</label>
          <select id="tipo" name="tipo" className="w-full h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-3">
            <option value="aula">Aula</option><option value="entrega">Entrega</option>
            <option value="prova">Prova</option><option value="evento">Evento</option>
          </select>
        </div>
        <div>
          <label htmlFor="turma" className="block text-sm font-medium text-slate-300 mb-1">Turma (vazio = todas)</label>
          <Input id="turma" name="turma" size="large" placeholder="Ex.: 2TDS1"
            className="bg-surface-dark border-surface-border text-slate-50" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="subject_id" className="block text-sm font-medium text-slate-300 mb-1">Disciplina (opcional)</label>
          <select id="subject_id" name="subject_id" className="w-full h-11 bg-surface-dark border border-surface-border text-slate-50 rounded-lg px-3">
            <option value="">Nenhuma</option>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="descricao" className="block text-sm font-medium text-slate-300 mb-1">Descrição</label>
        <Input.TextArea id="descricao" name="descricao" rows={2}
          className="bg-surface-dark border-surface-border text-slate-50" />
      </div>
      <Button type="primary" htmlType="submit" loading={loading} size="large"
        className="bg-brand-600 hover:bg-brand-500 border-none font-bold rounded-xl min-h-[44px]">
        Adicionar ao cronograma
      </Button>
    </form>
  );
}

export function DeleteScheduleButton({ id }: { id: string }) {
  return (
    <button type="button" aria-label="Apagar item do cronograma"
      className="text-xs font-bold text-slate-500 hover:text-red-400 min-h-[44px] px-2"
      onClick={async () => { if (confirm('Apagar esta data do cronograma?')) await deleteScheduleItem(id); }}>
      Apagar
    </button>
  );
}
