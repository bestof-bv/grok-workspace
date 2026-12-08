import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const ITEMS = [
  'Проверить установку: питание, автоматика',
  'Осмотреть фильтры',
  'Открыть все заслонки на 100%',
  'Проверить направление вращения вентилятора',
];

export function StepPrepare() {
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setChecked((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="p-8">
      <h2 className="text-h2 mb-6">Шаг 1 · Подготовка</h2>
      <div className="card max-w-2xl">
        <ul className="space-y-2">
          {ITEMS.map((label, i) => (
            <li key={i}>
              <button onClick={() => toggle(i)} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-gray-100">
                {checked.has(i) ? <CheckCircle2 size={18} className="text-success-500" /> : <Circle size={18} className="text-gray-300" />}
                <span className="text-sm">{label}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-caption text-text-secondary">Отмечено {checked.size} из {ITEMS.length}</p>
      </div>
    </div>
  );
}
