import { useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import { useReport } from '../lib/hooks';
import { AppShell } from '../app/AppShell';
import { Button } from '../components/Button';
import { StatusPill } from '../components/StatusPill';

export function ReportPreviewScreen() {
  const { reportId = '' } = useParams();
  const { data, isLoading } = useReport(reportId);
  if (isLoading || !data) return <AppShell><div className="p-8">Загрузка…</div></AppShell>;
  return (
    <AppShell>
      <header className="flex h-16 items-center justify-between border-b border-border-default bg-surface px-8">
        <div>
          <h1 className="text-h2">Отчёт {data.number}</h1>
          <p className="text-caption text-text-secondary">{data.objectName} · {data.createdAt}</p>
        </div>
        <div className="flex items-center gap-2">
          {data.signed ? <StatusPill status="ok">Подписан</StatusPill> : <StatusPill status="warn">Не подписан</StatusPill>}
          <Button variant="primary" leadingIcon={<Download size={14} />}>Скачать PDF</Button>
        </div>
      </header>
      <div className="flex-1 bg-gray-100 p-8">
        <div className="mx-auto max-w-[900px] bg-white p-8 shadow-lg">
          <p className="text-h3 text-brand-700">VentIQ · Отчёт</p>
          <p className="mt-4 text-sm">Превью готового PDF-отчёта.<br />Шаблон лежит в <code>report/report.html</code>.</p>
          <p className="mt-4 text-caption text-text-secondary">
            Сгенерируйте PDF командой: <code className="font-mono">npm run report</code>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
