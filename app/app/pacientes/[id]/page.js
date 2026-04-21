import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { patients } from '@/lib/mock';

export default function PatientProfile({ params }) {
  const p = patients.find(x => x.id === params.id) ?? patients[0];
  const timeline = [
    { t: 'Sessão 28 — 15/04/2026', s: 'Relato de melhora significativa em crises de ansiedade. Aplicada técnica de reestruturação cognitiva.' },
    { t: 'Sessão 27 — 08/04/2026', s: 'Explorado conflito familiar. Tarefa de casa: diário de pensamentos.' },
    { t: 'Sessão 26 — 01/04/2026', s: 'Avaliação de progresso mensal. Score GAD-7: 8 (era 12).' },
  ];
  return (
    <>
      <TopBar title={p.name} subtitle={`Desde ${p.since} · ${p.sessions} sessões`}
        actions={
          <>
            <Link href="/app/prontuario" className="btn-secondary hidden md:inline-flex"><Icon name="edit_note" /> Novo SOAP</Link>
            <button className="btn-primary"><Icon name="event" /><span className="hidden sm:inline"> Agendar</span></button>
          </>
        }
      />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <div className="card">
            <h2 className="text-base font-bold text-ink">Histórico clínico</h2>
            <ul className="mt-4 space-y-4">
              {timeline.map(t => (
                <li key={t.t} className="flex gap-4">
                  <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-brand-500 ring-4 ring-brand-100" />
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.t}</div>
                    <p className="mt-1 text-sm text-ink-muted">{t.s}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="text-base font-bold text-ink">Triagem inicial (IA)</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { t:'Motivo da busca', v:'Ansiedade relacionada ao trabalho e sono.' },
                { t:'Histórico', v:'Tratamento prévio em 2022 (9 meses).' },
                { t:'Medicações', v:'Escitalopram 10mg (psiquiatra).' },
                { t:'Expectativas', v:'Retomar controle emocional e sono.' },
              ].map(x => (
                <div key={x.t} className="rounded-xl bg-surface-low p-4">
                  <div className="text-xs font-semibold uppercase text-ink-soft">{x.t}</div>
                  <p className="mt-1 text-sm text-ink">{x.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-bold text-ink">Dados</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink-soft">Telefone</dt><dd className="font-semibold">{p.phone}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Idade</dt><dd className="font-semibold">{p.age} anos</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Status</dt><dd className="font-semibold">{p.status}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-soft">Próxima</dt><dd className="font-semibold">{p.nextSession ?? '—'}</dd></div>
            </dl>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold text-ink">Acompanhamento</h3>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-soft">GAD-7</span><span className="font-bold">8 <span className="text-xs text-emerald-600">↓ 4</span></span></div>
              <div className="flex justify-between"><span className="text-ink-soft">PHQ-9</span><span className="font-bold">6 <span className="text-xs text-emerald-600">↓ 2</span></span></div>
              <div className="flex justify-between"><span className="text-ink-soft">Frequência</span><span className="font-bold">Semanal</span></div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
