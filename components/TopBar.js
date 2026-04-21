'use client';
import Icon from './Icon';

export default function TopBar({ title, subtitle, actions }) {
  return (
    <header className="sticky top-0 z-20 border-b border-surface-top bg-white/85 backdrop-blur">
      <div className="flex items-center gap-4 px-6 py-4">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold text-ink sm:text-xl">{title}</h1>
          {subtitle && <p className="truncate text-sm text-ink-soft">{subtitle}</p>}
        </div>
        <div className="hidden md:flex items-center gap-2 rounded-full border border-surface-top bg-surface-low px-3 py-1.5 w-72">
          <Icon name="search" className="text-[18px] text-ink-soft" />
          <input
            placeholder="Buscar pacientes, sessões, mensagens…"
            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-ink-soft"
          />
        </div>
        <button className="relative rounded-full p-2 text-ink-muted hover:bg-surface-mid">
          <Icon name="notifications" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-peach-300"></span>
        </button>
        {actions}
      </div>
    </header>
  );
}
