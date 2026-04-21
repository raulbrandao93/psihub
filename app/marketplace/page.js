'use client';
import { useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';
import { psychologists, specialties, approaches, formatCurrency } from '@/lib/mock';

function Filters({ onClose }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between lg:hidden">
        <h3 className="text-base font-bold text-ink">Filtros</h3>
        <button onClick={onClose} className="rounded-full p-2 hover:bg-surface-low" aria-label="Fechar"><Icon name="close" /></button>
      </div>
      <div>
        <div className="label">Especialidade</div>
        <div className="flex flex-wrap gap-1.5">
          {specialties.slice(0, 8).map(s => (
            <label key={s} className="flex items-center gap-1.5 rounded-full border border-surface-top px-2.5 py-1 text-xs text-ink-muted hover:bg-surface-low cursor-pointer">
              <input type="checkbox" className="rounded text-brand-600" /> {s}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="label">Abordagem</div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
          {approaches.map(a => (
            <label key={a} className="flex items-center gap-2 text-sm text-ink-muted">
              <input type="checkbox" className="rounded text-brand-600" /> {a}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="label">Preço até</div>
        <input type="range" min="50" max="400" defaultValue="250" className="w-full accent-brand-600" />
        <div className="mt-1 flex justify-between text-xs text-ink-soft"><span>R$ 50</span><span>R$ 400</span></div>
      </div>
      <div>
        <div className="label">Formato</div>
        <div className="grid grid-cols-3 gap-1.5">
          {['Online','Presencial','Híbrido'].map(a => (
            <label key={a} className="flex items-center gap-1.5 rounded-xl border border-surface-top px-2 py-1.5 text-xs text-ink-muted hover:bg-surface-low cursor-pointer">
              <input type="checkbox" className="rounded text-brand-600" defaultChecked={a==='Online'} /> {a}
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="label">Avaliação mínima</div>
        <div className="flex gap-1.5">
          {[5,4,3].map(r => (
            <button key={r} className="rounded-full border border-surface-top px-3 py-1 text-xs font-semibold hover:bg-surface-low">{r}★+</button>
          ))}
        </div>
      </div>
      <button className="btn-primary w-full lg:hidden" onClick={onClose}>Aplicar filtros</button>
    </div>
  );
}

export default function Marketplace() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 z-10 border-b border-surface-top bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
          <Link href="/" className="shrink-0"><Logo size="sm" /></Link>
          <div className="hidden md:flex flex-1 items-center gap-2 rounded-full border border-surface-top bg-surface-low px-4 py-2">
            <Icon name="search" className="text-ink-soft" />
            <input placeholder="Busque por especialidade, abordagem ou nome…" className="w-full bg-transparent text-sm focus:outline-none placeholder:text-ink-soft" />
          </div>
          <button className="md:hidden ml-auto rounded-full p-2 text-ink-muted hover:bg-surface-low" aria-label="Buscar"><Icon name="search" /></button>
          <Link href="/login" className="btn-ghost hidden sm:inline-flex">Sou psicólogo(a)</Link>
          <Link href="/signup" className="btn-primary">Entrar</Link>
        </div>
      </header>

      <section className="border-b border-surface-top bg-gradient-to-b from-white to-surface">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl md:text-4xl">Encontre o psicólogo ideal para você</h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink-muted">Mais de 3.200 profissionais verificados no CFP. Online ou presencial.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['Ansiedade','Depressão','Casais','Adolescentes','Luto','Burnout','Autoestima'].map(s => (
              <button key={s} className="chip hover:bg-brand-100">{s}</button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-24">
            <h3 className="text-sm font-bold text-ink">Filtros</h3>
            <div className="mt-4"><Filters /></div>
          </div>
        </aside>

        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={()=>setOpen(false)} />
            <div className="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-soft">
              <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-surface-top" />
              <Filters onClose={()=>setOpen(false)} />
            </div>
          </div>
        )}

        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div className="text-sm text-ink-muted"><b className="text-ink">{psychologists.length}</b> psicólogos encontrados</div>
            <div className="flex items-center gap-2">
              <button onClick={()=>setOpen(true)} className="lg:hidden btn-secondary text-xs">
                <Icon name="tune" /> Filtros
              </button>
              <span className="text-xs text-ink-soft hidden sm:inline">Ordenar:</span>
              <select className="rounded-full border border-surface-top bg-white px-3 py-1.5 text-xs font-semibold text-ink">
                <option>Mais bem avaliados</option>
                <option>Preço (menor)</option>
                <option>Preço (maior)</option>
                <option>Mais avaliações</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {psychologists.map(p => (
              <Link key={p.id} href={`/marketplace/${p.id}`} className="card transition hover:-translate-y-0.5 hover:shadow-soft">
                <div className="flex gap-3 sm:gap-4">
                  <img src={p.avatar} alt={p.name} className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm sm:text-base font-bold text-ink">{p.name}</h3>
                      <button className="shrink-0 rounded-full p-1.5 text-ink-soft hover:bg-surface-low" aria-label="Favoritar">
                        <Icon name="favorite" className="text-[18px]" />
                      </button>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-ink-soft">
                      <Icon name="location_on" className="text-[14px]" /> <span className="truncate">{p.city} · {p.format.join(' · ')}</span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs sm:text-sm text-ink-muted">{p.bio}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {p.specialties.slice(0, 3).map(s => <span key={s} className="chip">{s}</span>)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-surface-top pt-3">
                  <div className="flex items-center gap-1 text-sm">
                    <Icon name="star" className="text-peach-300" /> <b>{p.rating}</b>
                    <span className="text-ink-soft">({p.reviews})</span>
                  </div>
                  <div className="hidden sm:block text-xs text-ink-soft">Próximo: <b className="text-ink">{p.nextSlot}</b></div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider text-ink-soft">Sessão</div>
                    <div className="text-base font-extrabold text-brand-700">{formatCurrency(p.price)}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
