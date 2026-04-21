import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { currentUser } from '@/lib/mock';

const sections = [
  { k:'perfil', i:'person', t:'Perfil', d:'Nome, bio, foto, especialidades' },
  { k:'seguranca', i:'shield', t:'Segurança', d:'Senha, 2FA, sessões ativas' },
  { k:'notifs', i:'notifications', t:'Notificações', d:'Email, push, WhatsApp' },
  { k:'horarios', i:'schedule', t:'Horários e política', d:'Agenda, cancelamento, preço' },
  { k:'integracoes', i:'extension', t:'Integrações', d:'Mercado Pago, Google, WhatsApp, Instagram' },
  { k:'privacidade', i:'lock', t:'Privacidade & LGPD', d:'Dados, exportação, exclusão' },
];

export default function Configuracoes() {
  return (
    <>
      <TopBar title="Configurações" subtitle="Tudo sobre sua conta e integrações." />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="card h-max p-2">
          {sections.map((s,i) => (
            <button key={s.k} className={`sidebar-link w-full text-left ${i===0?'active':''}`}>
              <Icon name={s.i} className="text-[20px]" /> {s.t}
            </button>
          ))}
        </aside>
        <div className="space-y-5">
          <div className="card">
            <h2 className="text-base font-bold">Perfil profissional</h2>
            <div className="mt-4 flex items-center gap-4">
              <img src={currentUser.avatar} alt="" className="h-20 w-20 rounded-2xl object-cover" />
              <div className="flex flex-col gap-2">
                <button className="btn-secondary text-xs"><Icon name="upload" /> Alterar foto</button>
                <button className="btn-ghost text-xs">Remover</button>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div><label className="label">Nome completo</label><input className="input" defaultValue={currentUser.name} /></div>
              <div><label className="label">CRP</label><input className="input" defaultValue={currentUser.crp} readOnly /></div>
              <div><label className="label">Email profissional</label><input className="input" defaultValue={currentUser.email} /></div>
              <div><label className="label">WhatsApp</label><input className="input" defaultValue="+55 11 98765-4321" /></div>
              <div className="sm:col-span-2"><label className="label">Bio</label>
                <textarea className="input" rows="3" defaultValue="Psicóloga clínica TCC, mais de 12 anos atendendo adultos em momentos de transição." />
              </div>
              <div><label className="label">Preço da sessão</label><input className="input" defaultValue="R$ 180" /></div>
              <div><label className="label">Duração padrão</label>
                <select className="input"><option>50 minutos</option><option>45 minutos</option><option>1 hora</option></select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn-ghost">Descartar</button>
              <button className="btn-primary">Salvar alterações</button>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="card">
              <h3 className="text-sm font-bold">Segurança</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center justify-between"><span>2FA (app autenticador)</span><span className="chip">Ativo</span></li>
                <li className="flex items-center justify-between"><span>Sessões ativas</span><span>3 dispositivos</span></li>
                <li className="flex items-center justify-between"><span>Última troca de senha</span><span className="text-ink-soft">há 42 dias</span></li>
              </ul>
              <button className="btn-secondary mt-4 w-full text-xs"><Icon name="key" /> Alterar senha</button>
            </div>
            <div className="card">
              <h3 className="text-sm font-bold">Integrações</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  ['payments','Mercado Pago','Conectado'],
                  ['event','Google Calendar','Conectado'],
                  ['chat','WhatsApp Business','Conectado'],
                  ['photo_camera','Instagram','Conectado'],
                  ['language','Domínio próprio','Pendente'],
                ].map(([i,t,s]) => (
                  <li key={t} className="flex items-center justify-between rounded-xl bg-surface-low p-2.5">
                    <span className="flex items-center gap-2"><Icon name={i} className="text-brand-600 text-[18px]" /> {t}</span>
                    <span className={`chip ${s==='Pendente'?'chip-peach':''}`}>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="text-sm font-bold">Notificações</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {['Novo agendamento','Cancelamento','Novo pagamento','Nova avaliação','Mensagens não respondidas'].map((t,i) => (
                  <li key={t} className="flex items-center justify-between">
                    <span className="text-ink-muted">{t}</span>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input type="checkbox" defaultChecked={i<4} className="peer sr-only" />
                      <div className="h-5 w-9 rounded-full bg-surface-mid transition peer-checked:bg-brand-600"></div>
                      <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-4"></div>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="text-sm font-bold">LGPD & Privacidade</h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center justify-between"><span>Exportar dados</span><button className="btn-ghost text-xs">Solicitar</button></li>
                <li className="flex items-center justify-between"><span>Consentimentos</span><button className="btn-ghost text-xs">Revisar</button></li>
                <li className="flex items-center justify-between"><span>Deletar conta</span><button className="text-xs font-semibold text-rose-600 hover:underline">Excluir</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
