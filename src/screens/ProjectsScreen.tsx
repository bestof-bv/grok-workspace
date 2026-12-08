import { useNavigate } from 'react-router-dom';
import { Plus, FolderOpen } from 'lucide-react';
import { useProjects } from '../lib/hooks';
import { AppShell } from '../app/AppShell';
import { Button } from '../components/Button';
import { useApp } from '../app/store';

export function ProjectsScreen() {
  const nav = useNavigate();
  const { data: projects = [], isLoading } = useProjects();
  const [, dispatch] = useApp();
  return (
    <AppShell>
      <header className="flex h-16 items-center justify-between border-b border-border-default bg-surface px-8">
        <h1 className="text-h2">Проекты</h1>
        <Button variant="primary" leadingIcon={<Plus size={16} />}>Новый проект</Button>
      </header>
      <div className="flex-1 p-8">
        {isLoading ? (
          <p className="text-text-secondary">Загрузка…</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <button key={p.id} onClick={() => { dispatch({ type: 'setProject', payload: p }); nav(`/projects/${p.id}/upload`); }}
                className="card text-left transition hover:shadow-md focus:outline-none">
                <div className="flex items-start justify-between">
                  <FolderOpen size={20} className="text-brand-500" />
                  <span className="pill pill--ok">Активен</span>
                </div>
                <h3 className="mt-3 text-h3">{p.name}</h3>
                <p className="text-caption text-text-secondary">{p.object}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-pill bg-gray-100">
                  <div className="h-full w-3/4 bg-brand-500" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
