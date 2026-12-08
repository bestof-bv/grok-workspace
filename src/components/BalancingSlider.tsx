import { useState } from 'react';
import { StatusPill } from './StatusPill';
import { Button } from './Button';

export function BalancingSlider({ diffuserId, design, initial = 60 }: { diffuserId: string; design: number; initial?: number }) {
  const [pct, setPct] = useState(initial);
  const actual = Math.round(design * (0.4 + (pct / 100) * 0.9));
  const d = ((actual - design) / design) * 100;
  const status = Math.abs(d) <= 5 ? 'ok' : Math.abs(d) <= 10 ? 'warn' : 'bad';
  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-text-secondary">{diffuserId}</span>
        <StatusPill status={status}>{d > 0 ? '+' : ''}{d.toFixed(1)}%</StatusPill>
      </div>
      <div className="flex justify-between text-sm">
        <span>Проект: <b className="font-mono">{design}</b></span>
        <span>Факт: <b className="font-mono">{actual}</b></span>
      </div>
      <input
        type="range" min={0} max={100} value={pct}
        onChange={(e) => setPct(+e.target.value)}
        className="h-2 w-full cursor-pointer appearance-none rounded-pill bg-gray-100"
      />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="m" onClick={() => setPct(initial)}>Сброс</Button>
        <Button variant="primary" size="m">Применить</Button>
      </div>
    </div>
  );
}
