import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';

export default function Publicar() {
  return (
    <>
      <TopBar title="Publicar site" subtitle="Domínio, SEO e compartilhamento." />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <div className="card">
            <h2 className="text-base font-bold">Domínio</h2>
            <div className="mt-4 rounded-xl bg-surface-low p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-ink-soft">Gratuito</div>
                  <div className="font-semibold">psihub.com.br/<b>drelena</b></div>
                </div>
                <span className="chip">Ativo</span>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-surface-top p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-ink-soft">Domínio próprio</div>
                  <input className="input mt-1" defaultValue="www.elenamartins.com.br" />
                </div>
                <button className="btn-secondary">Conectar</button>
              </div>
              <p className="mt-2 text-xs text-ink-soft">Adicione 1 registro CNAME apontando para psihub.app. Guia passo-a-passo disponível.</p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-base font-bold">SEO</h2>
            <div className="mt-3 space-y-3 text-sm">
              <div><label className="label">Título (até 60 caracteres)</label><input className="input" defaultValue="Dra. Elena Martins · Psicóloga TCC em São Paulo" /></div>
              <div><label className="label">Descrição (até 160 caracteres)</label><input className="input" defaultValue="Psicóloga clínica TCC, atendimento online e presencial para adultos. Ansiedade, burnout e autoestima. Agende sua sessão." /></div>
              <div><label className="label">Palavras-chave</label><input className="input" defaultValue="psicóloga, TCC, ansiedade, burnout, São Paulo, online" /></div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-base font-bold">Compartilhar</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[['share','Link'],['qr_code','QR Code'],['link','Copiar'],['mail','Email'],['public','Instagram']].map(([i,t])=>(
                <button key={t} className="btn-secondary text-xs"><Icon name={i} /> {t}</button>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="card bg-gradient-to-br from-brand-600 to-brand-800 text-white">
            <div className="text-xs uppercase tracking-widest opacity-80">Pronto para ir ao ar</div>
            <div className="mt-1 text-lg font-bold">Seu site está 100% configurado</div>
            <button className="mt-4 w-full rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 hover:bg-surface-low">
              <Icon name="rocket_launch" className="text-[18px] align-middle" /> Publicar agora
            </button>
            <Link href="/app/website" className="mt-2 block text-center text-xs underline opacity-80">Voltar ao editor</Link>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Checklist</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {['Domínio configurado','SEO preenchido','Bio e serviços','Botão de agendar','Política de privacidade (LGPD)'].map(t => (
                <li key={t} className="flex items-center gap-2 text-ink-muted"><Icon name="check_circle" className="text-emerald-500 text-[18px]" /> {t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
