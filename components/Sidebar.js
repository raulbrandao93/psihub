'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Icon from './Icon';
import { currentUser } from '@/lib/mock';
import { useNav } from './NavContext';
import { useEffect } from 'react';

const nav = [
  { section: 'Clínica', items: [
    { href: '/app', icon: 'dashboard', label: 'Dashboard' },
    { href: '/app/agenda', icon: 'calendar_month', label: 'Agenda' },
    { href: '/app/pacientes', icon: 'groups', label: 'Pacientes' },
    { href: '/app/prontuario', icon: 'edit_note', label: 'Prontuário SOAP' },
  ]},
  { section: 'Comunicação', items: [
    { href: '/app/whatsapp', icon: 'chat', label: 'WhatsApp IA' },
    { href: '/app/instagram', icon: 'photo_camera', label: 'Instagram' },
    { href: '/app/criativos', icon: 'auto_awesome', label: 'Criativos IA' },
    { href: '/app/biblioteca', icon: 'collections_bookmark', label: 'Biblioteca' },
  ]},
  { section: 'Crescimento', items: [
    { href: '/app/financeiro', icon: 'payments', label: 'Financeiro' },
    { href: '/app/cursos', icon: 'school', label: 'Cursos' },
    { href: '/app/website', icon: 'language', label: 'Website' },
    { href: '/app/marketplace', icon: 'storefront', label: 'Marketplace' },
  ]},
  { section: 'Conta', items: [
    { href: '/app/configuracoes', icon: 'settings', label: 'Configurações' },
  ]},
];

function NavList({ onNavigate }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4">
      {nav.map((group) => (
        <div key={group.section} className="mb-5">
          <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-ink-soft">
            {group.section}
          </div>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href || (item.href !== '/app' && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link href={item.href} onClick={onNavigate} className={`sidebar-link ${active ? 'active' : ''}`}>
                    <Icon name={item.icon} className="text-[20px]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function UserBadge() {
  return (
    <div className="border-t border-surface-top p-4">
      <div className="flex items-center gap-3 rounded-xl bg-surface-low p-3">
        <img src={currentUser.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-ink">{currentUser.name}</div>
          <div className="truncate text-xs text-ink-soft">CRP {currentUser.crp} · {currentUser.plan}</div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { open, close } = useNav();

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-surface-top bg-white lg:flex">
        <div className="px-6 py-4 border-b border-surface-top">
          <Link href="/app" aria-label="PsiHub"><Logo size="md" /></Link>
        </div>
        <NavList />
        <UserBadge />
      </aside>

      <div
        className={`fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm transition lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
        aria-hidden
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-surface-top bg-white shadow-soft transition-transform duration-200 lg:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Menu lateral"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-surface-top">
          <Link href="/app" onClick={close} aria-label="PsiHub"><Logo size="sm" /></Link>
          <button onClick={close} className="rounded-full p-2 text-ink-muted hover:bg-surface-low" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <NavList onNavigate={close} />
        <UserBadge />
      </aside>
    </>
  );
}
