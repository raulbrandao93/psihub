import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';

const steps = [
  { n: 1, label: 'Dados', active: true },
  { n: 2, label: 'CFP & Documentos' },
  { n: 3, label: 'Perfil' },
];

export default function Signup() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-brand-50">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/"><Logo /></Link>
        <Link href="/login" className="text-sm font-semibold text-brand-700 hover:underline">Já tenho conta</Link>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-20">
        <div className="mb-8 flex items-center justify-center gap-3">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center gap-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${s.active ? 'bg-brand-600 text-white shadow-soft' : 'bg-surface-mid text-ink-muted'}`}>{s.n}</div>
              <span className={`text-sm font-semibold ${s.active ? 'text-ink' : 'text-ink-soft'}`}>{s.label}</span>
              {i < steps.length - 1 && <div className="h-px w-10 bg-surface-top" />}
            </div>
          ))}
        </div>

        <div className="card">
          <h1 className="text-2xl font-bold text-ink">Crie sua conta de psicólogo(a)</h1>
          <p className="mt-1 text-sm text-ink-muted">Apenas profissionais verificados no CFP podem atender pacientes na plataforma.</p>

          <form className="mt-6 grid gap-4 sm:grid-cols-2" action="/signup/verify">
            <div className="sm:col-span-2">
              <label className="label">Nome completo</label>
              <input className="input" placeholder="Como aparece no diploma" />
            </div>
            <div>
              <label className="label">Email profissional</label>
              <input className="input" type="email" placeholder="voce@clinica.com" />
            </div>
            <div>
              <label className="label">WhatsApp</label>
              <input className="input" placeholder="(11) 99999-9999" />
            </div>
            <div>
              <label className="label">CPF</label>
              <input className="input" placeholder="000.000.000-00" />
            </div>
            <div>
              <label className="label">Número CFP (e.g. 06/123456)</label>
              <input className="input" placeholder="06/123456" />
            </div>
            <div>
              <label className="label">Senha</label>
              <input className="input" type="password" placeholder="Mínimo 8 caracteres" />
            </div>
            <div>
              <label className="label">Confirmar senha</label>
              <input className="input" type="password" />
            </div>
            <label className="sm:col-span-2 flex items-start gap-2 text-sm text-ink-muted">
              <input type="checkbox" className="mt-1 rounded text-brand-600 focus:ring-brand-300" />
              Declaro que li e aceito os <a className="font-semibold text-brand-700 hover:underline" href="#">Termos</a> e a <a className="font-semibold text-brand-700 hover:underline" href="#">Política de Privacidade (LGPD)</a>.
            </label>
            <div className="sm:col-span-2 flex items-center justify-between">
              <Link href="/" className="btn-ghost"><Icon name="arrow_back" className="text-[18px]" /> Voltar</Link>
              <button className="btn-primary">Continuar <Icon name="arrow_forward" className="text-[18px]" /></button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
