import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { BarChart, LineChart, Donut } from '@/components/Charts';
import { monthlyRevenue, noShowSeries, formatCurrency } from '@/lib/mock';

const transactions = [
  { d:'20/04', who:'Elena Richardson', m:'Pix', v:180, s:'Confirmado' },
  { d:'19/04', who:'Marcos Oliveira', m:'Cartão 2x', v:180, s:'Confirmado' },
  { d:'18/04', who:'Carolina Braga', m:'Pix', v:180, s:'Confirmado' },
  { d:'17/04', who:'Comissão PsiHub', m:'—', v:-210, s:'Débito', debit:true },
  { d:'15/04', who:'Fernanda Dias', m:'Pix', v:180, s:'Reembolsado', refund:true },
  { d:'12/04', who:'Payout conta banco', m:'TED', v:-4200, s:'Enviado', debit:true },
];

export default function Financeiro() {
  return (
    <>
      <TopBar title="Financeiro" subtitle="Receita, comissão, reembolsos e payout via Mercado Pago."
        actions={
          <>
            <button className="btn-ghost hidden md:inline-flex"><Icon name="download" /> Exportar</button>
            <button className="btn-primary"><Icon name="account_balance" /><span className="hidden sm:inline"> Nova retirada</span></button>
          </>
        }
      />
      <div className="p-4 sm:p-6 space-y-6">
        <div className="grid gap-3 sm:gap-4 grid-cols-2 xl:grid-cols-4">
          {[
            { t:'Receita bruta (abr)', v:formatCurrency(19250), d:'+14,6%', i:'payments' },
            { t:'Comissão PsiHub', v:formatCurrency(-2310), d:'12% de 84 sessões', i:'percent' },
            { t:'Reembolsos', v:formatCurrency(-360), d:'2 sessões canceladas', i:'undo' },
            { t:'Líquido', v:formatCurrency(16580), d:'+11,8%', i:'savings' },
          ].map(k => (
            <div key={k.t} className="stat-card">
              <div className="flex items-center gap-2 text-ink-muted"><Icon name={k.i} className="text-[18px] text-brand-600" /> <span className="text-xs sm:text-sm font-semibold">{k.t}</span></div>
              <div className="mt-2 text-xl sm:text-2xl font-extrabold text-ink break-words">{k.v}</div>
              <div className="text-xs text-ink-soft">{k.d}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="card xl:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Receita × meta</h2>
              <div className="hidden sm:block text-sm text-ink-soft">Meta: R$ 20.000</div>
            </div>
            <div className="mt-5"><LineChart data={monthlyRevenue} height={200} /></div>
          </div>
          <div className="card">
            <h2 className="text-base font-bold">No-show mensal</h2>
            <div className="mt-5"><BarChart data={noShowSeries} accent="peach" /></div>
            <div className="mt-4 flex items-center gap-3">
              <Donut value={5} label="abril" accent="#f6ad55" size={90} />
              <div className="text-xs text-ink-muted">
                <div>Redução de <b className="text-emerald-600">-2pp</b> após ativar confirmação 3h antes.</div>
                <div className="mt-1">Dia crítico: <b>terças 20h</b>.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card overflow-hidden p-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-top p-4">
            <h2 className="text-base font-bold">Transações recentes</h2>
            <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
              <button className="rounded-full bg-white px-3 py-1 text-ink shadow-card">Todas</button>
              <button className="px-3 py-1">Entradas</button>
              <button className="px-3 py-1">Saídas</button>
            </div>
          </div>
          <table className="hidden md:table w-full text-sm">
            <thead className="bg-surface-low text-left text-[11px] uppercase tracking-wider text-ink-soft">
              <tr>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Descrição</th>
                <th className="px-4 py-3">Método</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-top">
              {transactions.map((t,i) => (
                <tr key={i} className="hover:bg-surface-low">
                  <td className="px-4 py-3 text-ink-muted">{t.d}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{t.who}</td>
                  <td className="px-4 py-3 text-ink-muted">{t.m}</td>
                  <td className="px-4 py-3"><span className={`chip ${t.refund?'chip-peach':''}`}>{t.s}</span></td>
                  <td className={`px-4 py-3 text-right font-bold ${t.debit?'text-rose-600':t.refund?'text-peach-500':'text-emerald-600'}`}>{formatCurrency(t.v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="md:hidden divide-y divide-surface-top">
            {transactions.map((t,i) => (
              <li key={i} className="flex items-center gap-3 p-3">
                <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${t.debit?'bg-rose-100 text-rose-600':t.refund?'bg-peach-100 text-peach-500':'bg-emerald-100 text-emerald-600'}`}>
                  <Icon name={t.debit?'arrow_upward':t.refund?'undo':'arrow_downward'} className="text-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">{t.who}</div>
                  <div className="text-xs text-ink-soft">{t.d} · {t.m} · {t.s}</div>
                </div>
                <div className={`text-sm font-bold ${t.debit?'text-rose-600':t.refund?'text-peach-500':'text-emerald-600'}`}>{formatCurrency(t.v)}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
