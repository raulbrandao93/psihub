'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Icon from './Icon';
import { currentUser } from '@/lib/mock';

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

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-surface-top bg-white lg:flex">
      <div className="px-6 py-5 border-b border-surface-top">
        <Link href="/app"><Logo size="md" /></Link>
      </div>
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
                    <Link href={item.href} className={`sidebar-link ${active ? 'active' : ''}`}>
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
      <div className="border-t border-surface-top p-4">
        <div className="flex items-center gap-3 rounded-xl bg-surface-low p-3">
          <img src={currentUser.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-ink">{currentUser.name}</div>
            <div className="truncate text-xs text-ink-soft">CRP {currentUser.crp} · {currentUser.plan}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
