'use client';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';
import { messages } from '@/lib/mock';

const thread = [
  { from:'Elena', text:'Oi! Posso remarcar minha sessão de terça pra quinta 19h?', t:'09:40' },
  { from:'IA', text:'Claro, Elena! Encontrei estes horários na quinta (24/04): 19:00 ✅, 20:00 ✅, 21:00 ✅. Qual prefere?', t:'09:40', ai:true },
  { from:'Elena', text:'19h por favor 🙏', t:'09:41' },
  { from:'IA', text:'Prontinho! Sua sessão foi reagendada para quinta 24/04 às 19h. Cancelei a anterior (terça) sem custo, pois está dentro do prazo de 24h. Um novo link de confirmação foi enviado para seu email. 💜', t:'09:42', ai:true },
];

export default function WhatsApp() {
  const [mobileView, setMobileView] = useState('chat'); // 'list' | 'chat' | 'info'
  return (
    <>
      <TopBar title="WhatsApp IA" subtitle="Sua assistente 24/7 para agendamentos e triagem."
        actions={<button className="btn-primary"><Icon name="bolt" className="text-[18px]" /><span className="hidden sm:inline"> Testar</span></button>}
      />

      <div className="md:hidden sticky top-[57px] z-10 flex border-b border-surface-top bg-white text-xs font-semibold">
        {[['list','inbox','Conversas'],['chat','chat','Chat'],['info','info','Info']].map(([k,i,l]) => (
          <button key={k} onClick={()=>setMobileView(k)}
            className={`flex flex-1 items-center justify-center gap-1.5 py-3 transition ${mobileView===k?'text-brand-700 border-b-2 border-brand-600':'text-ink-soft'}`}>
            <Icon name={i} className="text-[18px]" /> {l}
          </button>
        ))}
      </div>

      <div className="p-3 sm:p-6 grid gap-4 md:grid-cols-[280px_1fr] lg:grid-cols-[280px_1fr_300px]">
        <aside className={`card overflow-hidden p-0 ${mobileView==='list'?'':'hidden md:block'}`}>
          <div className="flex items-center gap-2 border-b border-surface-top p-3">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-surface-low px-3 py-1.5">
              <Icon name="search" className="text-ink-soft" />
              <input placeholder="Buscar conversa" className="w-full bg-transparent text-sm focus:outline-none" />
            </div>
          </div>
          <ul className="divide-y divide-surface-top max-h-[70vh] overflow-y-auto scrollbar-thin">
            {messages.map((m,i) => (
              <li key={m.id} onClick={()=>setMobileView('chat')} className={`flex gap-3 p-3 cursor-pointer ${i===0?'bg-brand-50':''} hover:bg-surface-low`}>
                <div className="h-10 w-10 shrink-0 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                  {m.from.split(' ').map(s=>s[0]).join('').slice(0,2)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between"><div className="truncate text-sm font-semibold">{m.from}</div><div className="text-[11px] text-ink-soft">{m.when}</div></div>
                  <p className="truncate text-xs text-ink-muted">{m.preview}</p>
                  {m.flagged && <span className="mt-1 inline-flex chip-peach text-[10px]"><Icon name="priority_high" className="text-[12px]"/> Atenção</span>}
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <section className={`card flex flex-col p-0 overflow-hidden ${mobileView==='chat'?'':'hidden md:flex'}`} style={{minHeight:'70vh'}}>
          <div className="flex items-center gap-3 border-b border-surface-top p-3 sm:p-4">
            <button onClick={()=>setMobileView('list')} className="rounded-full p-1.5 hover:bg-surface-low md:hidden" aria-label="Voltar">
              <Icon name="arrow_back" />
            </button>
            <div className="h-10 w-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">ER</div>
            <div className="flex-1 min-w-0">
              <div className="truncate text-sm font-semibold">Elena Richardson</div>
              <div className="text-xs text-ink-soft"><Icon name="circle" className="text-[8px] text-emerald-500 align-middle" /> online · IA ativa</div>
            </div>
            <button onClick={()=>setMobileView('info')} className="rounded-full p-2 hover:bg-surface-low lg:hidden" aria-label="Info"><Icon name="info" /></button>
            <button className="hidden sm:block rounded-full p-2 hover:bg-surface-low"><Icon name="videocam" /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-surface-low/60 p-3 sm:p-4">
            {thread.map((t,i) => (
              <div key={i} className={`flex ${t.ai || t.from==='IA' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 text-sm shadow-card ${t.ai ? 'bg-brand-600 text-white' : 'bg-white'}`}>
                  <div className="flex items-center gap-1 text-[11px] font-semibold opacity-80">
                    {t.ai && <><Icon name="auto_awesome" className="text-[13px]" /> Assistente IA</>} {!t.ai && t.from}
                  </div>
                  <p className="mt-0.5">{t.text}</p>
                  <div className="mt-1 text-right text-[10px] opacity-70">{t.t}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-surface-top bg-white p-2 sm:p-3">
            <div className="flex items-center gap-2 rounded-full border border-surface-top bg-surface-low px-2 py-1 sm:px-3 sm:py-1.5">
              <button className="rounded-full p-1 hover:bg-surface-mid shrink-0"><Icon name="attach_file" className="text-[18px]" /></button>
              <input placeholder="Escreva ou deixe a IA responder…" className="flex-1 min-w-0 bg-transparent text-sm focus:outline-none" />
              <button className="btn-ghost text-xs hidden sm:inline-flex"><Icon name="auto_awesome" /> IA</button>
              <button className="rounded-full bg-brand-600 p-2 text-white hover:bg-brand-700 shrink-0"><Icon name="send" className="text-[18px]" /></button>
            </div>
          </div>
        </section>

        <aside className={`space-y-4 ${mobileView==='info'?'':'hidden lg:block'}`}>
          <div className="card">
            <h3 className="text-sm font-bold">Status da IA</h3>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-soft">Mensagens hoje</span><b>47</b></div>
              <div className="flex justify-between"><span className="text-ink-soft">Agendamentos auto</span><b>12</b></div>
              <div className="flex justify-between"><span className="text-ink-soft">Cobranças auto</span><b>8</b></div>
              <div className="flex justify-between"><span className="text-ink-soft">Escalar humano</span><b>3</b></div>
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Habilidades ativas</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                ['event','Agendar sessão'],
                ['update','Reagendar/cancelar'],
                ['receipt','Enviar recibo'],
                ['psychology','Triagem inicial'],
                ['support','Detectar crise (CVV)'],
                ['help','Responder FAQ'],
              ].map(([i,t])=>(
                <li key={t} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-ink-muted"><Icon name={i} className="text-[18px] text-brand-600" /> {t}</span>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input type="checkbox" defaultChecked className="peer sr-only" />
                    <div className="h-5 w-9 rounded-full bg-surface-mid transition peer-checked:bg-brand-600"></div>
                    <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-4"></div>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="card bg-gradient-to-br from-rose-50 to-white border-rose-200">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-700"><Icon name="shield" /> Proteção de crise</div>
            <p className="mt-1 text-xs text-ink-muted">Se o paciente mencionar autolesão ou suicídio, a IA envia CVV (188) imediatamente e te avisa.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
