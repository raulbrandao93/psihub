import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';
import { psychologists, formatCurrency } from '@/lib/mock';

export default function PsychologistProfile({ params }) {
  const p = psychologists.find(x => x.id === params.id) ?? psychologists[0];

  const slots = ['Hoje 19:00','Hoje 20:00','Qua 08:00','Qua 14:00','Qui 10:00','Qui 19:00','Sex 08:00','Sex 16:00'];
  const reviews = [
    { n: 'Carolina B.', r: 5, t: 'Sessões transformadoras. Escuta ativa e acolhedora.', d: 'há 2 semanas' },
    { n: 'Rafael M.', r: 5, t: 'Ajudou muito a lidar com ansiedade no trabalho.', d: 'há 1 mês' },
    { n: 'Júlia S.', r: 4, t: 'Excelente profissional, recomendo demais.', d: 'há 2 meses' },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-surface-top bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/marketplace" className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink">
            <Icon name="arrow_back" /> Voltar ao marketplace
          </Link>
          <Logo size="md" />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="card">
            <div className="flex flex-col gap-5 sm:flex-row">
              <img src={p.avatar} alt={p.name} className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-ink">{p.name}</h1>
                  <span className="chip"><Icon name="verified" className="text-[14px]" /> CFP verificado</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
                  <span className="flex items-center gap-1"><Icon name="star" className="text-peach-300 text-[18px]" /> <b>{p.rating}</b> · {p.reviews} avaliações</span>
                  <span className="flex items-center gap-1"><Icon name="location_on" className="text-[16px]" /> {p.city}</span>
                  <span className="flex items-center gap-1"><Icon name="videocam" className="text-[16px]" /> {p.format.join(' · ')}</span>
                </div>
                <p className="mt-3 text-ink-muted">{p.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.specialties.map(s => <span key={s} className="chip">{s}</span>)}
                  {p.approaches.map(a => <span key={a} className="chip-peach">{a}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-5">
            <h2 className="text-lg font-bold text-ink">Sobre o atendimento</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {[
                { i:'schedule', t:'Duração', v:'50 minutos' },
                { i:'event', t:'Disponibilidade', v:'Seg–Sex · 08h–21h' },
                { i:'translate', t:'Idiomas', v:'Português · Inglês' },
                { i:'workspace_premium', t:'Formação', v:'Mestrado PUC-SP · 12 anos de carreira' },
              ].map(x => (
                <div key={x.t} className="flex items-center gap-3 rounded-xl bg-surface-low p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><Icon name={x.i} /></div>
                  <div>
                    <div className="text-xs text-ink-soft">{x.t}</div>
                    <div className="text-sm font-semibold text-ink">{x.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mt-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">Avaliações</h2>
              <Link href="#" className="text-sm font-semibold text-brand-700 hover:underline">Ver todas</Link>
            </div>
            <div className="mt-4 space-y-3">
              {reviews.map(r => (
                <div key={r.n} className="rounded-xl border border-surface-top p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                        {r.n.split(' ').map(s=>s[0]).join('')}
                      </div>
                      <div className="text-sm font-semibold text-ink">{r.n}</div>
                    </div>
                    <div className="flex items-center gap-0.5 text-peach-300">
                      {Array.from({ length: r.r }).map((_, i) => <Icon key={i} name="star" className="text-[16px]" />)}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-ink-muted">{r.t}</p>
                  <div className="mt-1 text-xs text-ink-soft">{r.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="card">
            <div className="text-xs uppercase tracking-wider text-ink-soft">Sessão de 50 min</div>
            <div className="mt-1 text-3xl font-extrabold text-brand-700">{formatCurrency(p.price)}</div>
            <p className="mt-1 text-xs text-ink-soft">Pagamento online via Pix, cartão ou boleto</p>

            <div className="mt-5">
              <div className="label">Escolha um horário</div>
              <div className="grid grid-cols-2 gap-2">
                {slots.map((s,i) => (
                  <button key={s} className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${i===0 ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-surface-top hover:bg-surface-low'}`}>{s}</button>
                ))}
              </div>
            </div>

            <button className="btn-primary mt-5 w-full">
              <Icon name="event_available" /> Agendar sessão
            </button>
            <button className="btn-secondary mt-2 w-full">
              <Icon name="chat" /> Enviar mensagem no WhatsApp
            </button>

            <div className="mt-5 rounded-xl bg-surface-low p-3 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5 font-semibold text-ink"><Icon name="info" className="text-[16px] text-brand-600" /> Política de cancelamento</div>
              <p className="mt-1">Cancelamento gratuito até 24h antes. Após esse prazo, cobra-se 50%.</p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
