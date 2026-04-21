import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { BarChart } from '@/components/Charts';
import { instagramPosts } from '@/lib/mock';

const engagement = [
  { label:'Seg', value:420 }, { label:'Ter', value:560 }, { label:'Qua', value:510 },
  { label:'Qui', value:720 }, { label:'Sex', value:840 }, { label:'Sáb', value:380 }, { label:'Dom', value:300 },
];

export default function InstagramPage() {
  return (
    <>
      <TopBar title="Instagram" subtitle="Gerencie conteúdo, agendamentos e insights do seu perfil."
        actions={
          <>
            <Link href="/app/criativos" className="btn-secondary hidden md:inline-flex"><Icon name="auto_awesome" /> Criar post IA</Link>
            <Link href="/app/biblioteca" className="btn-primary"><Icon name="schedule_send" /><span className="hidden sm:inline"> Agendar</span></Link>
          </>
        }
      />
      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="grid gap-3 sm:gap-4 grid-cols-2 xl:grid-cols-4">
          {[
            { t:'Seguidores', v:'8.420', d:'+12% mês', i:'group' },
            { t:'Alcance 30d', v:'94.1k', d:'+23%', i:'visibility' },
            { t:'Engajamento', v:'6,2%', d:'+1,3pp', i:'favorite' },
            { t:'Posts agendados', v:'12', d:'próximos 14 dias', i:'schedule' },
          ].map(k => (
            <div key={k.t} className="stat-card">
              <div className="flex items-center gap-2 text-ink-muted"><Icon name={k.i} className="text-[20px] text-brand-600" /> <span className="text-sm font-semibold">{k.t}</span></div>
              <div className="mt-2 text-xl sm:text-2xl font-extrabold">{k.v}</div>
              <div className="text-xs text-ink-soft">{k.d}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="card">
            <h2 className="text-base font-bold">Engajamento por dia</h2>
            <div className="mt-5"><BarChart data={engagement} /></div>
          </div>
          <div className="card bg-gradient-to-br from-brand-50 to-white">
            <h2 className="text-base font-bold flex items-center gap-2"><Icon name="auto_awesome" className="text-brand-600" /> Ideias IA</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                '5 mitos sobre terapia online',
                'Carrossel: técnicas de grounding',
                'Reels: meditação 60s para ansiedade',
                'Legenda com storytelling sobre autocompaixão',
              ].map(i => (
                <li key={i} className="flex items-center justify-between rounded-xl bg-white p-3 shadow-card">
                  <span className="text-sm">{i}</span>
                  <Link href="/app/criativos" className="btn-ghost text-xs">Criar <Icon name="arrow_forward" className="text-[14px]" /></Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Grid de posts</h2>
            <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
              <button className="rounded-full bg-white px-3 py-1 text-ink shadow-card">Publicados</button>
              <button className="px-3 py-1">Agendados</button>
              <button className="px-3 py-1">Rascunhos</button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {instagramPosts.map(p => (
              <div key={p.id} className="group relative overflow-hidden rounded-xl">
                <img src={p.cover} alt="" className="aspect-square w-full object-cover transition group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 text-[11px] text-white opacity-0 transition group-hover:opacity-100">
                  <div className="flex items-center gap-2 font-semibold">
                    <span className="flex items-center gap-1"><Icon name="favorite" className="text-[14px]" /> {p.likes}</span>
                    <span className="flex items-center gap-1"><Icon name="chat_bubble" className="text-[14px]" /> {p.comments}</span>
                  </div>
                  <div className="mt-0.5">{p.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-base font-bold">Insights dos posts</h2>
          <div className="mt-4 overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[600px] text-sm">
              <thead className="text-left text-[11px] uppercase tracking-wider text-ink-soft">
                <tr><th className="py-2">Post</th><th>Legenda</th><th>Curtidas</th><th>Comentários</th><th>Alcance</th></tr>
              </thead>
              <tbody className="divide-y divide-surface-top">
                {instagramPosts.map(p => (
                  <tr key={p.id} className="hover:bg-surface-low">
                    <td className="py-2"><img src={p.cover} alt="" className="h-10 w-10 rounded-lg object-cover" /></td>
                    <td className="pr-4 text-ink-muted">{p.caption}</td>
                    <td className="font-semibold">{p.likes}</td>
                    <td className="font-semibold">{p.comments}</td>
                    <td className="font-semibold">{p.reach.toLocaleString('pt-BR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
