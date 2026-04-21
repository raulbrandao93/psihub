import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { courses, formatCurrency } from '@/lib/mock';

const modules = [
  { name: 'Módulo 1 — Fundamentos', lessons: [
    { t:'Introdução ao uso ético da IA na clínica', d:'12 min', done:true },
    { t:'Panorama das ferramentas disponíveis', d:'18 min', done:true },
    { t:'LGPD aplicada a ferramentas de IA', d:'25 min' },
  ]},
  { name: 'Módulo 2 — Produtividade', lessons: [
    { t:'Resumindo prontuários com IA', d:'22 min' },
    { t:'Gerando plano terapêutico inicial', d:'30 min' },
    { t:'Templates e automações', d:'19 min' },
  ]},
  { name: 'Módulo 3 — Casos práticos', lessons: [
    { t:'Estudo de caso: ansiedade', d:'34 min' },
    { t:'Estudo de caso: luto complicado', d:'28 min' },
    { t:'Quiz final + certificado', d:'15 min' },
  ]},
];

export default function CourseDetail({ params }) {
  const c = courses.find(x => x.id === params.id) ?? courses[0];
  return (
    <>
      <TopBar title={c.title} subtitle={`${c.tutor} · ${c.duration} · ${c.students} alunos`} />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <div className="card overflow-hidden p-0">
            <div className="aspect-video w-full bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center">
              <div className="rounded-full bg-white/20 p-5 backdrop-blur">
                <Icon name="play_arrow" className="text-[64px] text-white" />
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="chip">{c.theme}</span>
                <span className="chip-peach"><Icon name="star" className="text-[14px]" /> {c.rating}</span>
                <span className="chip"><Icon name="workspace_premium" className="text-[14px]" /> Certificado</span>
              </div>
              <h2 className="mt-3 text-xl font-extrabold">Sobre o curso</h2>
              <p className="mt-2 text-ink-muted">Aprenda a integrar ferramentas de IA ao seu fluxo clínico sem comprometer a ética, o sigilo profissional e a LGPD. Inclui templates prontos, estudos de caso e certificado.</p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-base font-bold">Conteúdo do curso</h2>
            <div className="mt-4 space-y-3">
              {modules.map(m => (
                <div key={m.name} className="rounded-xl border border-surface-top">
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="font-semibold text-ink">{m.name}</div>
                    <div className="text-xs text-ink-soft">{m.lessons.length} aulas</div>
                  </div>
                  <ul className="divide-y divide-surface-top">
                    {m.lessons.map(l => (
                      <li key={l.t} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                        <Icon name={l.done ? 'check_circle' : 'play_circle'} className={`text-[20px] ${l.done ? 'text-emerald-500' : 'text-brand-600'}`} />
                        <span className="flex-1 text-ink">{l.t}</span>
                        <span className="text-xs text-ink-soft">{l.d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start space-y-5">
          <div className="card">
            <div className="text-xs uppercase tracking-wider text-ink-soft">Acesso vitalício</div>
            <div className="mt-1 text-3xl font-extrabold text-brand-700">{formatCurrency(c.price)}</div>
            <p className="text-xs text-ink-soft">12x de {formatCurrency(Math.round(c.price/12))} s/ juros</p>
            <button className="btn-primary mt-4 w-full">Inscrever-se</button>
            <button className="btn-secondary mt-2 w-full">Adicionar ao carrinho</button>
            <ul className="mt-4 space-y-1.5 text-sm">
              {['Acesso ilimitado','Materiais em PDF','Certificado','Fórum de alunos','Atualizações grátis'].map(t => (
                <li key={t} className="flex items-center gap-2 text-ink-muted"><Icon name="check" className="text-brand-600 text-[16px]" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Instrutor</h3>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-bold">PA</div>
              <div>
                <div className="font-semibold text-ink">{c.tutor}</div>
                <div className="text-xs text-ink-soft">PhD · 12 anos de clínica</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
