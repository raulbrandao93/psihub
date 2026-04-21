'use client';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import Icon from '@/components/Icon';

const formats = [
  { k:'post', name:'Post feed', i:'grid_view', ratio:'1:1' },
  { k:'reels', name:'Reels', i:'videocam', ratio:'9:16' },
  { k:'story', name:'Story', i:'smartphone', ratio:'9:16' },
  { k:'carousel', name:'Carrossel', i:'view_carousel', ratio:'1:1' },
];

const styles = ['Minimalista','Acolhedor','Vibrante','Elegante','Científico'];

const drafts = [
  { title:'Técnica 4-7-8 para ansiedade', img:'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=600&fit=crop' },
  { title:'Autocuidado é manutenção', img:'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=600&fit=crop' },
  { title:'TCC em 3 passos', img:'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=600&fit=crop' },
];

export default function Criativos() {
  const [format, setFormat] = useState('post');
  const [style, setStyle] = useState('Acolhedor');
  const [prompt, setPrompt] = useState('Técnicas simples de grounding para crises de ansiedade');
  return (
    <>
      <TopBar title="Criativos IA" subtitle="Gere posts, reels, stories e carrosséis em segundos." />
      <div className="p-4 sm:p-6 grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="space-y-5">
          <div className="card">
            <h3 className="text-sm font-bold">Formato</h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {formats.map(f => (
                <button key={f.k} onClick={()=>setFormat(f.k)} className={`flex flex-col items-start gap-1 rounded-xl border p-3 text-left text-xs ${format===f.k?'border-brand-500 bg-brand-50':'border-surface-top hover:bg-surface-low'}`}>
                  <Icon name={f.i} className="text-brand-600" />
                  <div className="font-semibold text-ink">{f.name}</div>
                  <div className="text-ink-soft">{f.ratio}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="text-sm font-bold">Tema / prompt</h3>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} rows={4} className="input mt-2 text-sm" />
            <h3 className="mt-4 text-sm font-bold">Estilo</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {styles.map(s => (
                <button key={s} onClick={()=>setStyle(s)} className={`chip ${style===s?'bg-brand-600 text-white hover:bg-brand-700':''}`}>{s}</button>
              ))}
            </div>
            <h3 className="mt-4 text-sm font-bold">Paleta</h3>
            <div className="mt-2 flex gap-2">
              {['#6b46c1','#b794f6','#f6ad55','#f9f9ff','#23005c'].map(c=>(
                <span key={c} className="h-7 w-7 cursor-pointer rounded-full ring-2 ring-white shadow-card" style={{background:c}} />
              ))}
            </div>
            <button className="btn-primary mt-5 w-full"><Icon name="auto_awesome" /> Gerar 4 variações</button>
          </div>
          <div className="card bg-gradient-to-br from-peach-100 to-white border-peach-200">
            <div className="flex items-center gap-2 text-sm font-bold text-peach-500"><Icon name="tips_and_updates" /> Dica da IA</div>
            <p className="mt-1 text-xs text-ink-muted">Posts no formato carrossel têm <b>2,3x</b> mais engajamento que imagens únicas para seu público.</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Variações geradas</h2>
              <div className="flex gap-1 rounded-full bg-surface-mid p-1 text-xs font-semibold text-ink-muted">
                <button className="rounded-full bg-white px-3 py-1 text-ink shadow-card">Imagens</button>
                <button className="px-3 py-1">Legenda</button>
                <button className="px-3 py-1">Hashtags</button>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {drafts.map((d,i) => (
                <div key={i} className="group relative overflow-hidden rounded-xl border border-surface-top">
                  <img src={d.img} alt="" className="aspect-square w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                    <div className="text-sm font-bold">{d.title}</div>
                    <div className="mt-2 flex gap-2 opacity-0 transition group-hover:opacity-100">
                      <button className="rounded-full bg-white px-3 py-1 text-xs font-bold text-ink">Editar</button>
                      <button className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold">Agendar</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-base font-bold">Legenda sugerida</h2>
            <div className="mt-3 rounded-xl bg-surface-low p-4 text-sm text-ink">
              <p>Você já sentiu que a ansiedade te paralisou? A técnica <b>4-7-8</b> é simples, validada e cabe no seu dia. Salve este post para a próxima vez que precisar 💜</p>
              <p className="mt-3">1️⃣ Inspire pelo nariz contando até 4.<br/>2️⃣ Segure o ar por 7.<br/>3️⃣ Expire lentamente pela boca por 8.</p>
              <p className="mt-3 text-brand-700">#saudemental #ansiedade #psicologia #terapia #autocuidado #tcc #mindfulness</p>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn-ghost text-xs"><Icon name="refresh" /> Regerar</button>
              <button className="btn-secondary text-xs"><Icon name="content_copy" /> Copiar</button>
              <button className="btn-primary text-xs ml-auto"><Icon name="schedule_send" /> Agendar no Instagram</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
