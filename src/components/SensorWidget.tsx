import { useEffect, useState } from 'react';
import { Bluetooth } from 'lucide-react';
import { StatusPill } from './StatusPill';

export function SensorWidget({ design }: { design: number }) {
  const [reading, setReading] = useState(412);
  useEffect(() => {
    const id = setInterval(() => setReading(412 + (Math.random() - 0.5) * 20), 1200);
    return () => clearInterval(id);
  }, []);
  const d = design ? ((reading - design) / design) * 100 : 0;
  const status = Math.abs(d) <= 5 ? 'ok' : Math.abs(d) <= 10 ? 'warn' : 'bad';
  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-h3">Анемометр BT-42</h3>
        <span className="inline-flex items-center gap-1 text-caption text-success-500">
          <Bluetooth size={14} /> Подключён
        </span>
      </div>
      <p className="font-mono text-[32px] tabular-nums leading-none">
        {reading.toFixed(0)}
        <span className="ml-1 text-sm text-text-secondary">м³/ч</span>
      </p>
      <StatusPill status={status}>Δ {d > 0 ? '+' : ''}{d.toFixed(1)}%</StatusPill>
    </div>
  );
}
