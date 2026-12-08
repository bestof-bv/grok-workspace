import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Download, Mail, FileSignature, CheckCircle2 } from 'lucide-react';
import { useApp } from '../app/store';
import { useCreateReport, useMeasurements } from '../lib/hooks';
import { KpiCard } from '../components/KpiCard';
import { StatusPill } from '../components/StatusPill';
import { Button } from '../components/Button';

export function ReportScreen() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const [state] = useApp();
  const { data: rows = [] } = useMeasurements(id);
  const { mutateAsync, isPending } = useCreateReport();
  const [signed, setSigned] = useState(false);

  const deltas = rows.map((r) => (r.design ? ((r.actual - r.design) / r.design) * 100 : 0));
  const meanDelta = deltas.reduce((a, b) => a + b, 0) / (deltas.length || 1);
  const outOfTolerance = deltas.filter((d) => Math.abs(d) > 10).length;

  const create = async () => {
    const rec = await mutateAsync({
      projectId: id,
      payload: {
        rows, meanDelta, outOfTolerance, signed,
        projectName: state.project?.name ?? '—',
        objectName: state.project?.object ?? '—',
      },
    });
    nav(`/report/${rec.id}`);
  };

  return (
    <div className="space-y-4 p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-h2">Шаг 5 · Отчёт</h2>
        <StatusPill status="ok">Система сбалансирована</StatusPill>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <KpiCard label="Сбалансировано" value="4/4" />
        <KpiCard label="Среднее Δ" value={meanDelta.toFixed(1)} unit="%" />
        <KpiCard label="Точек замера" value={String(rows.length)} />
        <KpiCard label="Вне допуска" value={String(outOfTolerance)} />
      </div>
      <div className="flex gap-3">
        <Button variant="primary" leadingIcon={<Download size={16} />} onClick={create} disabled={isPending}>
          {isPending ? 'Формирую…' : 'Сформировать PDF'}
        </Button>
        <Button variant="secondary" leadingIcon={<Mail size={16} />}>Отправить</Button>
        <Button variant="secondary" leadingIcon={<FileSignature size={16} />} onClick={() => setSigned(true)} disabled={signed}>
          {signed ? 'Подписано' : 'Подписать'}
        </Button>
      </div>
      {signed && (
        <div className="card flex items-start gap-2 border border-success-500/30">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success-500" />
          <p className="text-sm">Отчёт подписан. Подпись будет в PDF.</p>
        </div>
      )}
    </div>
  );
}
