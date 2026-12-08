import { ArrowUp, ArrowDown } from 'lucide-react';

export interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  delta?: number;
  trend?: 'up' | 'down';
}

export function KpiCard({ label, value, unit, delta, trend }: KpiCardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="card">
      <p className="text-caption text-text-secondary">{label}</p>
      <p className="mt-2 font-mono text-[28px] font-medium tabular-nums leading-none">
        {value}
        {unit && <span className="ml-1 text-sm text-text-secondary">{unit}</span>}
      </p>
      {delta !== undefined && (
        <p className={`mt-2 inline-flex items-center gap-1 text-caption ${positive ? 'text-success-500' : 'text-danger-500'}`}>
          {trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          {delta > 0 ? '+' : ''}{delta}%
        </p>
      )}
    </div>
  );
}
