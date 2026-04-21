'use client';
import { useState } from 'react';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';

const templates = ['Sereno','Botânico','Clássico','Vibrante','Minimalista'];

export default function Website() {
  const [device, setDevice] = useState('desktop');
  return (
    <>
      <TopBar title="Website builder" subtitle="Sua página profissional publicada em minutos."
        actions={
          <>
            <button className="btn-ghost hidden md:inline-flex"><Icon name="visibility" /> Preview</button>
            <Link href="/app/website/publicar" className="btn-primary"><Icon name="rocket_launch" /><span className="hidden sm:inline"> Publicar</span></Link>
          </>
        }
      />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-bold">Blocos</h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                ['contacts','Hero'],['info','Sobre'],['psychology','Serviços'],['star','Depoimentos'],
                ['article','Blog'],['mail','Contato'],['quiz','FAQ'],['event','Agendar'],
              ].map(([i,t])=>(
                <button key={t} className="flex flex-col items-start gap-1 rounded-xl border border-surface-top bg-surface-low p-2.5 text-left text-xs hover:bg-brand-50">
                  <Icon name={i} className="text-brand-600 text-[18px]" />
                  <span className="font-semibold text-ink">{t}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Templates</h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {templates.map((t,i)=>(
                <button key={t} className={`rounded-xl border p-2 text-xs font-semibold ${i===0?'border-brand-500 bg-brand-50 text-brand-700':'border-surface-top hover:bg-surface-low'}`}>
                  <div className="mb-1 h-10 rounded bg-gradient-to-br from-brand-200 to-peach-200" />
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Cores</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {['#6b46c1','#3f1f82','#b794f6','#f6ad55','#f9f9ff','#161c27'].map(c=>(
                <span key={c} className="h-7 w-7 cursor-pointer rounded-full ring-2 ring-white shadow-card" style={{background:c}} />
              ))}
            </div>
          </div>
          <div className="card bg-gradient-to-br from-brand-50 to-white">
            <div className="flex items-center gap-2 text-sm font-bold text-brand-700"><Icon name="auto_awesome" /> Gerar com IA</div>
            <p className="mt-1 text-xs text-ink-muted">Descreva seu consultório e a IA monta um site completo.</p>
            <input className="input mt-2 text-sm" placeholder="Ex: TCC para adultos em SP…" />
            <button className="btn-primary mt-2 w-full text-xs"><Icon name="auto_awesome" /> Gerar</button>
          </div>
        </aside>

        <div className="card p-0 overflow-hidden">
          <div className="flex items-center justify-between border-b border-surface-top px-4 py-2">
            <div className="flex items-center gap-2 text-xs text-ink-soft">
              <Icon name="public" className="text-[16px]" /> psihub.com.br/<b className="text-ink">drelena</b>
            </div>
            <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
              {[['desktop','desktop_windows'],['tablet','tablet_mac'],['mobile','smartphone']].map(([k,i])=>(
                <button key={k} onClick={()=>setDevice(k)} className={`rounded-full px-3 py-1 flex items-center gap-1 ${device===k?'bg-white text-ink shadow-card':''}`}>
                  <Icon name={i} className="text-[16px]" /> {k}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-surface-low p-6">
            <div className={`mx-auto bg-white rounded-2xl shadow-soft overflow-hidden ${device==='mobile'?'max-w-sm':device==='tablet'?'max-w-2xl':'max-w-full'}`}>
              <div className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 px-8 py-16 text-white">
                <div className="text-xs uppercase tracking-wider opacity-80">Psicóloga · CRP 06/123456</div>
                <h1 className="mt-2 text-4xl font-extrabold leading-tight">Cuidar de si mesma é um ato de coragem.</h1>
                <p className="mt-3 max-w-xl opacity-90">Atendimento online e presencial para adultos. Foco em ansiedade, burnout e autoestima.</p>
                <div className="mt-6 flex gap-3">
                  <button className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700">Agendar sessão</button>
                  <button className="rounded-full border border-white/60 px-5 py-2.5 text-sm font-bold">Saiba mais</button>
                </div>
              </div>
              <div className="grid gap-4 p-8 md:grid-cols-3">
                {['Ansiedade','Burnout','Autoestima'].map(s => (
                  <div key={s} className="rounded-2xl border border-surface-top p-4">
                    <Icon name="psychology" className="text-brand-600" />
                    <div className="mt-2 font-bold">{s}</div>
                    <p className="mt-1 text-xs text-ink-muted">Abordagem baseada em evidências para cuidar de {s.toLowerCase()}.</p>
                  </div>
                ))}
              </div>
              <div className="bg-surface-low px-8 py-10">
                <h2 className="text-xl font-bold">Sobre mim</h2>
                <p className="mt-2 max-w-2xl text-sm text-ink-muted">Sou psicóloga clínica com formação em TCC, com mais de 12 anos atendendo adultos em momentos de transição.</p>
              </div>
              <div className="px-8 py-10 text-center">
                <h2 className="text-xl font-bold">Vamos conversar?</h2>
                <button className="btn-primary mt-3">Agendar avaliação gratuita</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
