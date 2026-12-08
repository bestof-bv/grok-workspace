import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../app/AppShell';
import { FileDropzone } from '../components/FileDropzone';
import { AiParseProgress } from '../components/AiParseProgress';
import { Button } from '../components/Button';

export function UploadScreen() {
  const nav = useNavigate();
  const { id } = useParams();
  const [files, setFiles] = useState<File[]>([]);
  return (
    <AppShell>
      <header className="flex h-16 items-center justify-between border-b border-border-default bg-surface px-8">
        <h1 className="text-h2">Загрузка планов</h1>
      </header>
      <div className="grid flex-1 grid-cols-2 gap-6 p-8">
        <div>
          <FileDropzone onAdd={(fs) => setFiles((prev) => [...prev, ...fs])} />
          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((f, i) => (
                <li key={i} className="rounded-md border border-border-default bg-white px-3 py-2 text-sm">
                  {f.name} · {(f.size / 1024 / 1024).toFixed(1)} MB
                </li>
              ))}
            </ul>
          )}
        </div>
        {files.length > 0 && <AiParseProgress />}
      </div>
      <footer className="sticky bottom-0 flex justify-between border-t border-border-default bg-surface px-8 py-4">
        <Button variant="secondary" onClick={() => nav('/projects')}>← Отменить</Button>
        <Button variant="primary" onClick={() => nav(`/projects/${id}/schema`)}>Перейти к схеме →</Button>
      </footer>
    </AppShell>
  );
}
