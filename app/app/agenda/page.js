import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { appointments } from '@/lib/mock';

const days = ['Seg 21','Ter 22','Qua 23','Qui 24','Sex 25','Sáb 26','Dom 27'];
const hours = ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'];

const gridBlocks = [
  { day:'Ter 22', hour:'19:00', patient:'Elena R.', type:'Individual', color:'bg-brand-600 text-white' },
  { day:'Ter 22', hour:'20:00', patient:'Carolina B.', type:'Individual', color:'bg-brand-500 text-white' },
  { day:'Qua 23', hour:'18:00', patient:'Marcos O.', type:'Individual', color:'bg-peach-300 text-peach-500' },
  { day:'Qui 24', hour:'08:00', patient:'Fernanda D.', type:'Avaliação', color:'bg-brand-100 text-brand-700' },
  { day:'Sex 25', hour:'18:00', patient:'Marcos O.', type:'Individual', color:'bg-brand-500 text-white' },
  { day:'Sex 25', hour:'19:00', patient:'Rodrigo A.', type:'Individual', color:'bg-brand-500 text-white' },
];

export default function Agenda() {
  return (
    <>
      <TopBar title="Agenda" subtitle="Gerencie suas sessões e horários."
        actions={
          <>
            <button className="btn-ghost hidden md:inline-flex"><Icon name="sync" /> Google Cal</button>
            <button className="btn-primary"><Icon name="add" /><span className="hidden sm:inline"> Nova sessão</span></button>
          </>
        }
      />

      <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button className="rounded-full p-2 hover:bg-surface-low"><Icon name="chevron_left" /></button>
              <div className="text-base font-bold text-ink">Abril 2026 · Semana 17</div>
              <button className="rounded-full p-2 hover:bg-surface-low"><Icon name="chevron_right" /></button>
              <button className="btn-ghost text-xs">Hoje</button>
            </div>
            <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
              {['Dia','Semana','Mês'].map((v,i)=>(
                <button key={v} className={`rounded-full px-3 py-1 ${i===1 ? 'bg-white text-ink shadow-card' : ''}`}>{v}</button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-[70px_repeat(7,1fr)] border-b border-surface-top text-xs font-semibold text-ink-soft">
                <div></div>
                {days.map(d => (
                  <div key={d} className="px-2 py-2 text-center">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-[70px_repeat(7,1fr)]">
                {hours.map(h => (
                  <div key={h} className="contents">
                    <div className="border-r border-surface-top py-3 pr-2 text-right text-[11px] font-medium text-ink-soft">{h}</div>
                    {days.map(d => {
                      const block = gridBlocks.find(b => b.day===d && b.hour===h);
                      return (
                        <div key={d+h} className="h-14 border-b border-r border-surface-top/60 p-1">
                          {block && (
                            <div className={`h-full rounded-lg ${block.color} px-2 py-1 shadow-card`}>
                              <div className="truncate text-[11px] font-bold">{block.patient}</div>
                              <div className="truncate text-[10px] opacity-80">{block.type}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card">
            <h2 className="text-base font-bold text-ink">Próximas sessões</h2>
            <ul className="mt-4 space-y-2.5">
              {appointments.map(a => (
                <li key={a.id} className="flex items-center gap-3 rounded-xl border border-surface-top p-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 font-bold text-xs text-center leading-tight">
                    {a.when.slice(8,10)}/04<br/>{a.when.slice(11,16)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-ink">{a.patient}</div>
                    <div className="text-xs text-ink-soft">{a.type} · {a.channel} · {a.duration} min</div>
                  </div>
                  <span className={`chip ${a.status==='Confirmado' ? '' : 'chip-peach'}`}>{a.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="text-base font-bold text-ink">Horários disponíveis</h2>
            <p className="text-xs text-ink-soft">Defina quando você atende.</p>
            <div className="mt-4 space-y-2.5">
              {['Segunda','Terça','Quarta','Quinta','Sexta','Sábado'].map((d,i) => (
                <div key={d} className="flex items-center justify-between rounded-xl border border-surface-top px-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input type="checkbox" defaultChecked={i<5} className="peer sr-only" />
                      <div className="h-5 w-9 rounded-full bg-surface-mid transition peer-checked:bg-brand-600"></div>
                      <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-4"></div>
                    </label>
                    <span className="text-sm font-semibold text-ink">{d}</span>
                  </div>
                  <div className="text-xs text-ink-soft">{i<5 ? '08:00 – 21:00' : 'Off'}</div>
                </div>
              ))}
            </div>
            <button className="btn-secondary mt-4 w-full">Salvar horários</button>
          </div>
        </div>
      </div>
    </>
  );
}
