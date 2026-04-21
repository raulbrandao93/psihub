import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';

export default function Login() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500 p-10 text-white">
        <Logo size="md" white />
        <div>
          <h2 className="text-3xl font-bold leading-tight">Sua clínica digital começa aqui.</h2>
          <p className="mt-3 max-w-md text-white/80">Acesso seguro com verificação CFP, 2FA opcional e conformidade LGPD.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {['Agenda IA', 'WhatsApp IA', 'Mercado Pago', 'Prontuário SOAP'].map(i => (
              <div key={i} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm">
                <Icon name="check_circle" className="text-[18px]" /> {i}
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-white/60">Protegido por criptografia ponta a ponta · CFP + LGPD</div>
      </div>

      <div className="flex items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden"><Logo /></div>
          <h1 className="text-2xl font-bold text-ink">Acesse sua conta</h1>
          <p className="mt-1 text-sm text-ink-muted">Entre com seu email profissional para continuar.</p>

          <form className="mt-8 space-y-4" action="/app">
            <div>
              <label className="label">Email profissional</label>
              <input className="input" type="email" defaultValue="elena@psihub.com.br" />
            </div>
            <div>
              <label className="label">Senha</label>
              <input className="input" type="password" defaultValue="••••••••" />
              <div className="mt-1.5 text-right">
                <Link href="#" className="text-xs font-semibold text-brand-700 hover:underline">Esqueci minha senha</Link>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-muted">
              <input type="checkbox" className="rounded text-brand-600 focus:ring-brand-300" /> Manter conectado
            </label>
            <button className="btn-primary w-full">Entrar <Icon name="arrow_forward" className="text-[18px]" /></button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-soft">
            <div className="h-px flex-1 bg-surface-top" /> ou continue com <div className="h-px flex-1 bg-surface-top" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-full border border-surface-top bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <Icon name="g_mobiledata" className="text-[22px] text-brand-600" /> Google
            </button>
            <button className="flex items-center justify-center gap-2 rounded-full border border-surface-top bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
              <Icon name="badge" className="text-[20px] text-brand-600" /> CFP Login
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-ink-muted">
            Ainda não tem conta? <Link href="/signup" className="font-semibold text-brand-700 hover:underline">Criar agora</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
