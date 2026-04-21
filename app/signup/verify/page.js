import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';

const docs = [
  { name: 'RG (frente e verso)', status: 'Pendente' },
  { name: 'CPF', status: 'Pendente' },
  { name: 'Diploma de Psicologia', status: 'Pendente' },
  { name: 'Registro CFP', status: 'Verificado', ok: true },
];

export default function Verify() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-brand-50">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/"><Logo /></Link>
        <div className="text-sm text-ink-soft">Etapa 2 de 3</div>
      </header>
      <main className="mx-auto max-w-3xl px-6 pb-20">
        <div className="card">
          <h1 className="text-2xl font-bold text-ink">Verificação de credenciais</h1>
          <p className="mt-1 text-sm text-ink-muted">Sua verificação no CFP foi confirmada. Agora envie os documentos para revisão da equipe.</p>

          <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-700">
              <Icon name="verified" /> CRP 06/123456 · Ativo no CFP
            </div>
            <p className="mt-1 text-xs text-brand-700/80">Consultado junto à base do Conselho Federal de Psicologia em tempo real.</p>
          </div>

          <ul className="mt-6 space-y-3">
            {docs.map(d => (
              <li key={d.name} className="flex items-center justify-between rounded-xl border border-surface-top bg-surface-low px-4 py-3">
                <div className="flex items-center gap-3">
                  <Icon name="description" className="text-ink-muted" />
                  <span className="text-sm font-medium text-ink">{d.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`chip ${d.ok ? '' : 'chip-peach'}`}>
                    <Icon name={d.ok ? 'check_circle' : 'schedule'} className="text-[14px]" /> {d.status}
                  </span>
                  {!d.ok && <button className="btn-secondary text-xs"><Icon name="upload" className="text-[16px]" /> Enviar</button>}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center justify-between">
            <Link href="/signup" className="btn-ghost"><Icon name="arrow_back" className="text-[18px]" /> Voltar</Link>
            <Link href="/app" className="btn-primary">Ir para plataforma <Icon name="arrow_forward" className="text-[18px]" /></Link>
          </div>
        </div>
      </main>
    </div>
  );
}
