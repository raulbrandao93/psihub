'use client';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { patients } from '@/lib/mock';

const sections = [
  { k:'S', name:'Subjetivo', placeholder:'Queixas, relatos, sentimentos do paciente…' },
  { k:'O', name:'Objetivo', placeholder:'Observações clínicas, comportamento, afeto…' },
  { k:'A', name:'Avaliação', placeholder:'Hipóteses, progressão, score de escalas…' },
  { k:'P', name:'Plano', placeholder:'Próximos passos, tarefas de casa, técnicas…' },
];

export default function Prontuario() {
  const [active, setActive] = useState('S');
  const [vals, setVals] = useState({
    S: 'Paciente relata redução na frequência de crises (2x esta semana vs. 5x anterior). Reporta sono melhor após exercícios de respiração diários.',
    O: 'Afeto mais estável. Menos verbalizações catastróficas. Bom contato visual ao longo da sessão.',
    A: 'Melhora clínica consistente. GAD-7: 8 (era 12). Manutenção de TCC com foco em reestruturação cognitiva.',
    P: 'Continuar diário de pensamentos. Introduzir exposição gradual a gatilho social no trabalho. Reagendar em 7 dias.',
  });
  return (
    <>
      <TopBar title="Prontuário SOAP" subtitle="Sessão nova · Elena Richardson · 21/04/2026 19:00"
        actions={
          <>
            <button className="btn-ghost hidden md:inline-flex"><Icon name="save" /> Rascunho</button>
            <button className="btn-primary"><Icon name="lock" /><span className="hidden sm:inline"> Assinar</span></button>
          </>
        }
      />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <div className="card">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Icon name="groups" className="text-ink-muted" />
                <select className="rounded-full border border-surface-top bg-white px-3 py-1.5 text-xs font-semibold" defaultValue={patients[0].name}>
                  {patients.map(p => <option key={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="schedule" className="text-ink-muted" />
                <input type="datetime-local" defaultValue="2026-04-21T19:00" className="rounded-full border border-surface-top bg-white px-3 py-1.5 text-xs font-semibold" />
              </div>
              <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted sm:ml-auto overflow-x-auto scrollbar-thin max-w-full">
                {sections.map(s => (
                  <button key={s.k} onClick={()=>setActive(s.k)} className={`shrink-0 rounded-full px-3 py-1 ${active===s.k ? 'bg-white text-brand-700 shadow-card' : ''}`}>
                    <span className="sm:hidden">{s.k}</span>
                    <span className="hidden sm:inline">{s.k} · {s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-surface-top">
              <div className="flex items-center justify-between border-b border-surface-top bg-surface-low px-4 py-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-ink-muted">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-white">{active}</span>
                  {sections.find(s=>s.k===active).name}
                </div>
                <div className="flex items-center gap-2 text-ink-soft">
                  <button className="rounded p-1 hover:bg-surface-mid"><Icon name="format_bold" className="text-[16px]" /></button>
                  <button className="rounded p-1 hover:bg-surface-mid"><Icon name="format_italic" className="text-[16px]" /></button>
                  <button className="rounded p-1 hover:bg-surface-mid"><Icon name="format_list_bulleted" className="text-[16px]" /></button>
                  <div className="h-4 w-px bg-surface-top" />
                  <button className="flex items-center gap-1 rounded px-2 py-1 font-semibold text-brand-700 hover:bg-brand-50"><Icon name="auto_awesome" className="text-[14px]" /> IA sugerir</button>
                </div>
              </div>
              <textarea
                value={vals[active]}
                onChange={(e)=>setVals({...vals,[active]:e.target.value})}
                rows={10}
                placeholder={sections.find(s=>s.k===active).placeholder}
                className="w-full resize-none rounded-b-2xl px-4 py-3 text-sm focus:outline-none"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-ink-soft">
                <Icon name="shield" className="text-brand-600 text-[16px]" /> Criptografado AES-256 · LGPD
              </div>
              <div className="flex items-center gap-2">
                <button className="btn-secondary text-xs"><Icon name="description" /> Exportar PDF</button>
                <button className="btn-primary text-xs">Salvar seção</button>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-bold text-ink flex items-center gap-2"><Icon name="auto_awesome" className="text-brand-600" /> Copiloto IA</h3>
            <p className="mt-1 text-xs text-ink-soft">Sugestões baseadas no histórico do paciente.</p>
            <div className="mt-3 space-y-2">
              {[
                'Sugerir tarefas de casa com base na última sessão',
                'Gerar resumo para próximo atendimento',
                'Calcular evolução de escalas (GAD-7, PHQ-9)',
                'Rastrear temas recorrentes do paciente',
              ].map(s => (
                <button key={s} className="w-full rounded-xl border border-surface-top bg-surface-low px-3 py-2 text-left text-xs font-semibold text-ink-muted hover:bg-brand-50 hover:text-brand-700">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold text-ink">Escalas</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center justify-between"><span className="text-ink-soft">GAD-7 (ansiedade)</span><span className="font-bold">8</span></li>
              <li className="flex items-center justify-between"><span className="text-ink-soft">PHQ-9 (depressão)</span><span className="font-bold">6</span></li>
              <li className="flex items-center justify-between"><span className="text-ink-soft">ISI (insônia)</span><span className="font-bold">4</span></li>
            </ul>
            <button className="btn-ghost mt-3 w-full text-xs"><Icon name="add" /> Nova aplicação</button>
          </div>
        </aside>
      </div>
    </>
  );
}
