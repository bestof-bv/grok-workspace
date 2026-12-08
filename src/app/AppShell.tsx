import { ReactNode } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { useApp } from './store';

export function AppShell({ children }: { children: ReactNode }) {
  const { id } = useParams();
  const [{ project }] = useApp();
  const pid = id ?? project?.id;
  const NAV = [
    { to: '/projects', label: 'Проекты', end: true },
    ...(pid
      ? [
          { to: `/projects/${pid}/schema`, label: 'Схема', end: false },
          { to: `/projects/${pid}/wizard`, label: 'Запуск', end: false },
          { to: `/projects/${pid}/wizard/report`, label: 'Отчёт', end: false },
        ]
      : []),
  ];
  return (
    <div className="grid min-h-screen grid-cols-[264px_1fr] bg-app font-sans text-text-primary">
      <aside className="border-r border-border-default bg-surface p-6">
        <div className="mb-8 text-xl font-bold text-brand-700">
          <span className="text-accent-500">◉</span> VentIQ
        </div>
        <nav className="space-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-sm transition ${
                  isActive ? 'bg-brand-100 font-semibold text-brand-500' : 'text-text-secondary hover:bg-gray-100'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex flex-col">{children}</main>
    </div>
  );
}
