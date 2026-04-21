import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { instagramPosts } from '@/lib/mock';

const calendar = [
  { day:21, posts:[{time:'09:00', t:'Reels', title:'Técnica 4-7-8', color:'bg-brand-600'}] },
  { day:22, posts:[{time:'18:00', t:'Carrossel', title:'Autocuidado', color:'bg-peach-300'}] },
  { day:23, posts:[] },
  { day:24, posts:[{time:'07:30', t:'Story', title:'Bom dia 💜', color:'bg-lilac-300'}, {time:'20:00', t:'Post', title:'TCC em 3 passos', color:'bg-brand-500'}] },
  { day:25, posts:[] },
  { day:26, posts:[{time:'10:00', t:'Reels', title:'Rotina', color:'bg-brand-600'}] },
  { day:27, posts:[] },
];

export default function Biblioteca() {
  return (
    <>
      <TopBar title="Biblioteca & Agendamento" subtitle="Todo o seu conteúdo, em um só lugar."
        actions={<button className="btn-primary"><Icon name="add" /><span className="hidden sm:inline"> Novo conteúdo</span></button>}
      />
      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Semana 17 · Abril 2026</h2>
            <div className="flex items-center gap-2">
              <button className="rounded-full p-2 hover:bg-surface-low"><Icon name="chevron_left" /></button>
              <button className="rounded-full p-2 hover:bg-surface-low"><Icon name="chevron_right" /></button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2 overflow-x-auto">
            {calendar.map((d,i) => (
              <div key={d.day} className="min-w-[90px] sm:min-w-0 min-h-[120px] sm:min-h-[140px] rounded-xl border border-surface-top bg-surface-low p-1.5 sm:p-2">
                <div className="text-xs font-bold text-ink-soft">{['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'][i]}</div>
                <div className="text-xl font-extrabold text-ink">{d.day}</div>
                <div className="mt-2 space-y-1">
                  {d.posts.map((p,j) => (
                    <div key={j} className={`rounded-lg px-2 py-1 text-[10px] font-semibold text-white ${p.color}`}>
                      <div>{p.time} · {p.t}</div>
                      <div className="truncate">{p.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-base font-bold">Conteúdo recente</h2>
            <ul className="mt-3 space-y-2">
              {instagramPosts.slice(0,5).map(p => (
                <li key={p.id} className="flex items-center gap-3 rounded-xl border border-surface-top p-2">
                  <img src={p.cover} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{p.caption}</div>
                    <div className="text-xs text-ink-soft">Publicado {p.date} · {p.likes} ♥ · {p.comments} 💬</div>
                  </div>
                  <button className="btn-ghost text-xs">Editar</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2 className="text-base font-bold">Hashtags mais performáticas</h2>
            <div className="mt-3 space-y-2">
              {[
                ['#saudemental', 24800, 9.2],
                ['#autocuidado', 18200, 7.4],
                ['#ansiedade', 15600, 6.8],
                ['#terapia', 12100, 5.3],
                ['#psicologia', 9800, 4.9],
              ].map(([tag,reach,eng]) => (
                <div key={tag} className="flex items-center justify-between rounded-xl bg-surface-low p-2.5 text-sm">
                  <span className="font-semibold text-brand-700">{tag}</span>
                  <span className="text-xs text-ink-soft">{reach.toLocaleString('pt-BR')} alcance · {eng}% engaj.</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
