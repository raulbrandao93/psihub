import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { courses, formatCurrency } from '@/lib/mock';

export default function Cursos() {
  const featured = courses.find(c => c.featured);
  const rest = courses.filter(c => !c.featured);
  return (
    <>
      <TopBar title="Cursos" subtitle="Capacite-se continuamente com os melhores instrutores." />
      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 p-6 text-white shadow-soft">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold"><Icon name="star" className="text-[14px]" /> Curso em destaque</span>
              <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">{featured.title}</h2>
              <p className="mt-1 opacity-90">Com {featured.tutor} · {featured.duration} · {featured.students} alunos</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link href={`/app/cursos/${featured.id}`} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 hover:bg-surface-low">Começar agora</Link>
                <div className="text-sm opacity-90">{formatCurrency(featured.price)} à vista · 12x s/ juros</div>
              </div>
            </div>
            <img src={featured.cover} alt="" className="h-44 w-72 rounded-2xl object-cover shadow-soft" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Todos','Atendimento online','Marketing','Finanças','Abordagens','IA / Produtividade','Supervisão'].map((t,i)=>(
            <button key={t} className={`chip ${i===0?'bg-brand-600 text-white hover:bg-brand-700':''}`}>{t}</button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map(c => (
            <Link key={c.id} href={`/app/cursos/${c.id}`} className="card transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-brand-100 to-peach-100 flex items-center justify-center">
                <Icon name="play_circle" className="text-[56px] text-brand-600" />
              </div>
              <span className="mt-4 chip">{c.theme}</span>
              <h3 className="mt-2 text-base font-bold leading-tight">{c.title}</h3>
              <p className="text-sm text-ink-muted">{c.tutor}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-soft">
                <span className="flex items-center gap-1"><Icon name="schedule" className="text-[14px]" /> {c.duration}</span>
                <span className="flex items-center gap-1"><Icon name="star" className="text-peach-300 text-[14px]" /> {c.rating} ({c.students})</span>
              </div>
              <div className="mt-3 text-lg font-extrabold text-brand-700">{formatCurrency(c.price)}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
