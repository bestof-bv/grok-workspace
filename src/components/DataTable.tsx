import { MeasurementRow } from '../lib/types';
import { StatusPill } from './StatusPill';

function deltaPct(design: number, actual: number) {
  return design ? ((actual - design) / design) * 100 : 0;
}

export function deltaStatus(d: number): 'ok' | 'warn' | 'bad' {
  const a = Math.abs(d);
  if (a <= 5) return 'ok';
  if (a <= 10) return 'warn';
  return 'bad';
}

export function DataTable({ rows }: { rows: MeasurementRow[] }) {
  return (
    <div className="card p-0 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-caption text-text-secondary">
          <tr>
            {['ID', 'Помещение', 'Диффузор', 'Проект', 'Факт', 'Δ %', 'Статус'].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => {
            const d = deltaPct(r.design, r.actual);
            const st = deltaStatus(d);
            return (
              <tr key={r.id} className="h-12 hover:bg-brand-100/30 transition">
                <td className="px-4 font-mono tabular-nums text-text-secondary">{r.id}</td>
                <td className="px-4">{r.room}</td>
                <td className="px-4 text-text-secondary">{r.diffuser}</td>
                <td className="px-4 text-right font-mono tabular-nums">{r.design}</td>
                <td className="px-4 text-right font-mono tabular-nums">{r.actual}</td>
                <td className={`px-4 text-right font-mono tabular-nums ${st==='ok'?'text-success-500':st==='warn'?'text-warning-500':'text-danger-500'}`}>
                  {d > 0 ? '+' : ''}{d.toFixed(1)}%
                </td>
                <td className="px-4">
                  <StatusPill status={st}>{st==='ok'?'Норма':st==='warn'?'Пограничное':'Брак'}</StatusPill>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
