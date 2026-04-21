import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { patients } from '@/lib/mock';

const moodColor = { 'Melhor': 'bg-emerald-100 text-emerald-700', 'Neutro': 'bg-surface-mid text-ink-muted', 'Ansiosa': 'bg-peach-100 text-peach-500', 'Pior': 'bg-rose-100 text-rose-700' };

export default function Pacientes() {
  return (
    <>
      <TopBar title="Pacientes" subtitle="Todos os pacientes sob seu cuidado."
        actions={<button className="btn-primary hidden sm:inline-flex"><Icon name="person_add" /> Novo paciente</button>}
      />
      <div className="p-4 sm:p-6 space-y-5">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 rounded-full border border-surface-top bg-white px-3 py-1.5 flex-1 min-w-[200px] max-w-sm">
            <Icon name="search" className="text-ink-soft" />
            <input placeholder="Buscar paciente…" className="w-full bg-transparent text-sm focus:outline-none" />
          </div>
          <select className="rounded-full border border-surface-top bg-white px-3 py-1.5 text-xs font-semibold">
            <option>Todos</option><option>Ativos</option><option>Pausados</option>
          </select>
          <button className="btn-primary sm:hidden ml-auto"><Icon name="person_add" /> Novo</button>
        </div>

        <div className="card hidden md:block overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-surface-low text-left text-[11px] uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-4 py-3">Paciente</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Sessões</th>
                <th className="px-4 py-3">Desde</th>
                <th className="px-4 py-3">Humor última sessão</th>
                <th className="px-4 py-3">Próxima sessão</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-top">
              {patients.map(p => (
                <tr key={p.id} className="hover:bg-surface-low">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                        {p.name.split(' ').map(s=>s[0]).slice(0,2).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-ink">{p.name}</div>
                        <div className="text-xs text-ink-soft">{p.age} anos · {p.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={`chip ${p.status==='Ativo' ? '' : 'chip-peach'}`}>{p.status}</span></td>
                  <td className="px-4 py-3 font-semibold">{p.sessions}</td>
                  <td className="px-4 py-3 text-ink-muted">{p.since}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${moodColor[p.lastMood]}`}>{p.lastMood}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{p.nextSession ?? '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/app/pacientes/${p.id}`} className="btn-ghost text-xs">Abrir <Icon name="arrow_forward" className="text-[16px]" /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 md:hidden">
          {patients.map(p => (
            <Link key={p.id} href={`/app/pacientes/${p.id}`} className="card flex items-center gap-3 p-4 hover:shadow-soft transition">
              <div className="h-11 w-11 shrink-0 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-bold">
                {p.name.split(' ').map(s=>s[0]).slice(0,2).join('')}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="truncate font-semibold text-ink">{p.name}</div>
                  <span className={`chip text-[10px] ${p.status==='Ativo' ? '' : 'chip-peach'}`}>{p.status}</span>
                </div>
                <div className="text-xs text-ink-soft">{p.sessions} sessões · {p.age} anos</div>
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <span className={`rounded-full px-2 py-0.5 font-semibold ${moodColor[p.lastMood]}`}>{p.lastMood}</span>
                  {p.nextSession && <span className="text-ink-soft truncate">Próx: {p.nextSession.slice(5)}</span>}
                </div>
              </div>
              <Icon name="chevron_right" className="text-ink-soft" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
