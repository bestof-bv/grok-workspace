import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const ITEMS = [
  'В1 · Приточная · 4200 м³/ч',
  'В2 · Приточная · 3800 м³/ч',
  'В3 · Вытяжная · 4100 м³/ч',
  'В4 · Вытяжная · 2600 м³/ч',
  '101 Кабинет · Д-14 · 420 м³/ч',
  '102 Кабинет · Д-15 · 380 м³/ч',
];

export function AiParseProgress({ onDone }: { onDone?: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        const n = Math.min(100, p + 4 + Math.random() * 4);
        if (n >= 100) { clearInterval(id); onDone?.(); }
        return n;
      });
    }, 200);
    return () => clearInterval(id);
  }, [onDone]);
  const revealed = Math.floor((progress / 100) * ITEMS.length);
  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="inline-flex items-center gap-2 text-h3">
          <Sparkles size={18} className="text-brand-500" /> AI распознаёт
        </h3>
        <span className="font-mono text-sm text-text-secondary">{Math.round(progress)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-pill bg-gray-100">
        <div className="h-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <ul className="max-h-64 space-y-1 overflow-y-auto text-sm">
        {ITEMS.slice(0, revealed).map((it) => (
          <li key={it} className="flex items-center gap-2 py-1">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
