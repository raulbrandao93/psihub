import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { BarChart, LineChart, Donut } from '@/components/Charts';
import {
  currentUser, revenueSeries, monthlyRevenue, appointments, activities, messages, formatCurrency,
} from '@/lib/mock';

export default function Dashboard() {
  const today = appointments.slice(0, 4);

  return (
    <>
      <TopBar
        title={`Bom dia, ${currentUser.firstName} ✨`}
        subtitle="Aqui está um resumo da sua clínica hoje."
        actions={
          <Link href="/app/agenda" className="btn-primary">
            <Icon name="add" className="text-[18px]" /> <span className="hidden sm:inline">Nova sessão</span>
          </Link>
        }
      />

      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="grid gap-3 sm:gap-4 grid-cols-2 xl:grid-cols-4">
          {[
            { i:'payments', t:'Receita do mês', v: formatCurrency(19250), d:'+14,6% vs. mar', color:'brand' },
            { i:'event_available', t:'Sessões agendadas', v:'84', d:'12 esta semana', color:'brand' },
            { i:'groups', t:'Pacientes ativos', v:'32', d:'+3 novos este mês', color:'peach' },
            { i:'trending_down', t:'Taxa de no-show', v:'5%', d:'-2 p.p. vs. mar', color:'brand' },
          ].map(k => (
            <div key={k.t} className="stat-card">
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.color==='peach' ? 'bg-peach-100 text-peach-500' : 'bg-brand-100 text-brand-700'}`}>
                  <Icon name={k.i} />
                </div>
                <span className="text-xs font-semibold text-ink-soft">{k.d}</span>
              </div>
              <div className="mt-3 text-xl sm:text-2xl font-extrabold text-ink">{k.v}</div>
              <div className="text-xs sm:text-sm text-ink-muted">{k.t}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="card xl:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold text-ink">Receita — últimos 6 meses</h2>
                <p className="text-xs text-ink-soft">Modelo híbrido: mensalidade ou 12% por sessão (o que for maior)</p>
              </div>
              <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
                <button className="rounded-full bg-white px-3 py-1 text-ink shadow-card">Mensal</button>
                <button className="px-3 py-1">Semanal</button>
              </div>
            </div>
            <div className="mt-5">
              <LineChart data={monthlyRevenue} height={200} />
            </div>
          </div>

          <div className="card">
            <h2 className="text-base font-bold text-ink">Indicadores</h2>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-1.5">
                <Donut value={72} label="Ocupação" accent="#6b46c1" />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Donut value={95} label="Retenção" accent="#532aa8" />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Donut value={5} label="No-show" accent="#f6ad55" />
              </div>
            </div>
            <div className="mt-5 rounded-xl bg-surface-low p-3 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5 font-semibold text-ink"><Icon name="auto_awesome" className="text-brand-600 text-[16px]" /> Insight da IA</div>
              <p className="mt-1">Terças à tarde têm 28% mais no-shows. Considere enviar confirmação 3h antes ou redistribuir slots.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Próximas sessões</h2>
              <Link href="/app/agenda" className="text-sm font-semibold text-brand-700 hover:underline">Ver agenda</Link>
            </div>
            <ul className="mt-4 divide-y divide-surface-top">
              {today.map(s => (
                <li key={s.id} className="flex flex-wrap items-center gap-4 py-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 font-bold">
                    {s.when.slice(11,16)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-ink">{s.patient}</div>
                    <div className="text-xs text-ink-soft">{s.type} · {s.channel} · {s.duration} min</div>
                  </div>
                  <span className={`chip ${s.status==='Confirmado' ? '' : 'chip-peach'}`}>
                    <Icon name={s.status==='Confirmado' ? 'check_circle' : 'hourglass_empty'} className="text-[14px]" /> {s.status}
                  </span>
                  <div className="flex gap-1.5">
                    <button className="rounded-full p-2 text-ink-muted hover:bg-surface-low" title="Iniciar chamada"><Icon name="videocam" /></button>
                    <button className="rounded-full p-2 text-ink-muted hover:bg-surface-low" title="Enviar WhatsApp"><Icon name="chat" /></button>
                    <button className="rounded-full p-2 text-ink-muted hover:bg-surface-low" title="Detalhes"><Icon name="more_horiz" /></button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Caixa de entrada</h2>
              <span className="chip">2 não lidas</span>
            </div>
            <ul className="mt-4 space-y-2">
              {messages.map(m => (
                <li key={m.id} className="flex items-start gap-3 rounded-xl p-3 hover:bg-surface-low">
                  <div className="h-10 w-10 shrink-0 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                    {m.from.split(' ').map(s=>s[0]).join('').slice(0,2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate text-sm font-semibold text-ink">{m.from}</div>
                      <div className="text-[11px] text-ink-soft">{m.when}</div>
                    </div>
                    <p className="truncate text-xs text-ink-muted">{m.preview}</p>
                    <div className="mt-1 flex gap-1.5">
                      {m.ai && <span className="chip text-[10px]"><Icon name="auto_awesome" className="text-[12px]"/> IA respondeu</span>}
                      {m.flagged && <span className="chip-peach text-[10px]"><Icon name="priority_high" className="text-[12px]"/> Atenção</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/app/whatsapp" className="btn-secondary mt-4 w-full">Abrir WhatsApp <Icon name="arrow_forward" className="text-[18px]" /></Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-base font-bold text-ink">Receita da semana</h2>
            <div className="mt-5"><BarChart data={revenueSeries} /></div>
          </div>
          <div className="card">
            <h2 className="text-base font-bold text-ink">Últimas atividades</h2>
            <ul className="mt-4 space-y-3">
              {activities.map(a => (
                <li key={a.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={a.icon} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-ink">{a.title}</div>
                    <div className="text-xs text-ink-soft">{a.detail} · {a.when}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
