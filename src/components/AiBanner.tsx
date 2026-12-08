import { Sparkles } from 'lucide-react';
import { Button } from './Button';

export function AiBanner({ message, primaryLabel = 'Применить', secondaryLabel = 'Отмена', onPrimary, onSecondary }: {
  message: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-brand-300/40 bg-brand-100/60 px-4 py-3 m-4">
      <Sparkles size={18} className="shrink-0 text-brand-500" />
      <p className="flex-1 text-body-m text-brand-700">{message}</p>
      <Button variant="ghost" size="m" onClick={onSecondary}>{secondaryLabel}</Button>
      <Button variant="primary" size="m" onClick={onPrimary}>{primaryLabel}</Button>
    </div>
  );
}
