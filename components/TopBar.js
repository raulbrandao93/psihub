'use client';
import Icon from './Icon';
import { useNav } from './NavContext';

export default function TopBar({ title, subtitle, actions }) {
  const { toggle } = useNav();
  return (
    <header className="sticky top-0 z-20 border-b border-surface-top bg-white/85 backdrop-blur">
      <div className="flex items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <button
          onClick={toggle}
          aria-label="Abrir menu"
          className="rounded-full p-2 text-ink-muted hover:bg-surface-mid lg:hidden"
        >
          <Icon name="menu" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-bold text-ink sm:text-lg md:text-xl">{title}</h1>
          {subtitle && <p className="truncate text-xs text-ink-soft sm:text-sm">{subtitle}</p>}
        </div>
        <div className="hidden xl:flex items-center gap-2 rounded-full border border-surface-top bg-surface-low px-3 py-1.5 w-72">
          <Icon name="search" className="text-[18px] text-ink-soft" />
          <input
            placeholder="Buscar pacientes, sessões, mensagens…"
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-ink-soft"
          />
        </div>
        <button className="rounded-full p-2 text-ink-muted hover:bg-surface-mid xl:hidden" aria-label="Buscar">
          <Icon name="search" />
        </button>
        <button className="relative rounded-full p-2 text-ink-muted hover:bg-surface-mid" aria-label="Notificações">
          <Icon name="notifications" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-peach-300"></span>
        </button>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
