import { Handle, Position, NodeProps } from 'reactflow';
import { Wind } from 'lucide-react';

const COLOR: Record<string, string> = {
  ok: 'var(--success-500)',
  warn: 'var(--warning-500)',
  bad: 'var(--danger-500)',
  neutral: 'var(--gray-300)',
};

export function DiffuserNode({ data }: NodeProps) {
  const d = data.design ? ((data.actual - data.design) / data.design) * 100 : 0;
  return (
    <div className="rounded-md border-2 bg-white px-2.5 py-1.5 shadow-sm" style={{ borderColor: COLOR[data.status], minWidth: 120 }}>
      <Handle type="target" position={Position.Left} className="!bg-brand-300" />
      <div className="flex items-center gap-1.5">
        <Wind size={12} style={{ color: COLOR[data.status] }} />
        <span className="text-xs font-semibold">{data.label}</span>
      </div>
      <p className="mt-0.5 flex items-baseline justify-between font-mono text-caption">
        <span>{data.actual}<span className="text-text-secondary">/{data.design}</span></span>
        <span style={{ color: COLOR[data.status] }}>{d > 0 ? '+' : ''}{d.toFixed(1)}%</span>
      </p>
      <Handle type="source" position={Position.Right} className="!bg-brand-300" />
    </div>
  );
}
