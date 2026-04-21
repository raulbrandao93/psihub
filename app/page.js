import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';

const features = [
  { icon: 'calendar_month', title: 'Agenda inteligente', text: 'Agendamento, reagendamento e lembretes automáticos.' },
  { icon: 'chat', title: 'IA no WhatsApp', text: 'Triagem, respostas, cobrança e recibos automáticos.' },
  { icon: 'payments', title: 'Pagamentos Mercado Pago', text: 'Cobranças, Pix, boleto, parcelamento e payout.' },
  { icon: 'edit_note', title: 'Prontuário SOAP', text: 'Anotações clínicas completas com assistência de IA.' },
  { icon: 'auto_awesome', title: 'Criativos com IA', text: 'Gere posts, legendas e artes para seu Instagram.' },
  { icon: 'language', title: 'Website builder', text: 'Sua página profissional publicada em minutos.' },
  { icon: 'school', title: 'Capacitação contínua', text: 'Marketplace de cursos e webinars para psicólogos.' },
  { icon: 'shield', title: 'LGPD + CFP', text: 'Conformidade regulatória de ponta a ponta.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-surface via-white to-brand-50">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6">
        <Logo size="sm" />
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted">
          <a href="#recursos">Recursos</a>
          <a href="#planos">Planos</a>
          <Link href="/marketplace">Marketplace</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-ghost hidden sm:inline-flex">Entrar</Link>
          <Link href="/signup" className="btn-primary text-xs sm:text-sm">Criar conta</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 sm:pt-10 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="chip">
              <Icon name="verified" className="text-[16px]" /> Verificado no CFP
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-6xl">
              Sua clínica digital, <span className="text-brand-600">com IA no WhatsApp</span>.
            </h1>
            <p className="mt-4 max-w-xl text-base text-ink-muted sm:mt-5 sm:text-lg">
              Marketplace, agenda, prontuário SOAP, cobranças automáticas, cursos e marketing —
              tudo integrado para psicólogos brasileiros.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:mt-8">
              <Link href="/signup" className="btn-primary text-base justify-center">
                Começar grátis <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
              <Link href="/app" className="btn-secondary text-base justify-center">
                <Icon name="play_circle" className="text-[18px]" /> Ver demo
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5 text-xs sm:text-sm text-ink-soft">
              <div className="flex items-center gap-1.5"><Icon name="verified_user" className="text-[18px] text-brand-600" /> LGPD</div>
              <div className="flex items-center gap-1.5"><Icon name="lock" className="text-[18px] text-brand-600" /> 2FA</div>
              <div className="flex items-center gap-1.5"><Icon name="support_agent" className="text-[18px] text-brand-600" /> Suporte 7 dias</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 sm:-inset-6 rounded-[2rem] bg-gradient-to-br from-brand-200/60 via-lilac-200/40 to-peach-100/50 blur-2xl" />
            <div className="relative rounded-3xl border border-white/60 bg-white/80 p-2 shadow-soft backdrop-blur">
              <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-5 sm:p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] sm:text-xs uppercase tracking-widest opacity-80">Receita do mês</div>
                    <div className="mt-1 text-2xl sm:text-3xl font-extrabold">R$ 19.250</div>
                  </div>
                  <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold">+14,6%</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 text-sm">
                  {[{l:'Sessões',v:'84'},{l:'Pacientes',v:'32'},{l:'No-show',v:'5%'}].map(k => (
                    <div key={k.l} className="rounded-xl bg-white/10 p-2.5 sm:p-3">
                      <div className="text-[10px] sm:text-xs opacity-80">{k.l}</div>
                      <div className="mt-0.5 text-base sm:text-lg font-bold">{k.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-3 space-y-2 p-2 sm:p-3">
                {[
                  { n: 'Elena R.', msg: 'Confirmada sessão de quinta 19h ✅', t: '09:42' },
                  { n: 'Marcos O.', msg: 'Recibo enviado pelo WhatsApp 💳', t: '09:10' },
                  { n: 'IA', msg: 'Triagem concluída de nova paciente', t: 'ontem' },
                ].map(m => (
                  <div key={m.n} className="flex items-center justify-between rounded-xl bg-surface-low px-3 py-2.5">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                        {m.n.split(' ').map(s => s[0]).join('').slice(0,2)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-ink">{m.n}</div>
                        <div className="truncate text-xs text-ink-soft">{m.msg}</div>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] text-ink-soft">{m.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="recursos" className="border-y border-surface-top bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <span className="chip-peach">Plataforma 8 em 1</span>
            <h2 className="mt-3 text-2xl font-bold text-ink sm:text-3xl md:text-4xl">Tudo o que sua clínica precisa</h2>
            <p className="mt-3 text-ink-muted">158 funcionalidades organizadas em 10 módulos para você ganhar tempo e cuidar melhor dos seus pacientes.</p>
          </div>
          <div className="mt-8 sm:mt-10 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(f => (
              <div key={f.title} className="card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={f.icon} />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{f.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl md:text-4xl">Modelo híbrido justo</h2>
          <p className="mt-3 text-ink-muted">Cobrado o valor que for maior entre a mensalidade ou a comissão por agendamento.</p>
        </div>
        <div className="mt-8 sm:mt-10 grid gap-5 md:grid-cols-3">
          {[
            { name: 'Starter', price: 'R$ 99', sub: '/mês + 15% por sessão', best: false, items: ['Agenda + marketplace','WhatsApp IA básica','Pagamentos Pix/cartão'] },
            { name: 'Pro', price: 'R$ 149', sub: '/mês + 12% por sessão', best: true, items: ['Tudo do Starter','Prontuário SOAP com IA','Criativos Instagram + Website builder'] },
            { name: 'Clínica', price: 'R$ 199', sub: '/mês + 10% por sessão', best: false, items: ['Tudo do Pro','Múltiplos psicólogos','Relatórios avançados + API'] },
          ].map(p => (
            <div key={p.name} className={`card relative ${p.best ? 'ring-2 ring-brand-500 shadow-soft' : ''}`}>
              {p.best && <span className="absolute -top-3 left-6 chip-peach">Mais popular</span>}
              <div className="text-sm font-semibold text-ink-muted">{p.name}</div>
              <div className="mt-2 flex items-end gap-1">
                <div className="text-3xl font-extrabold text-ink">{p.price}</div>
                <div className="pb-1 text-sm text-ink-soft">{p.sub}</div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {p.items.map(i => (
                  <li key={i} className="flex items-center gap-2 text-ink-muted">
                    <Icon name="check_circle" className="text-brand-600 text-[18px]" /> {i}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className={`mt-6 w-full ${p.best ? 'btn-primary' : 'btn-secondary'} justify-center`}>
                Começar com {p.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-surface-top bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6">
          <Logo size="sm" />
          <p className="text-center text-xs text-ink-soft">© {new Date().getFullYear()} PsiHub · Feito com 💜 para psicólogos brasileiros.</p>
          <div className="flex gap-3 text-xs text-ink-soft">
            <a href="#">Privacidade</a><a href="#">Termos</a><a href="#">LGPD</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
