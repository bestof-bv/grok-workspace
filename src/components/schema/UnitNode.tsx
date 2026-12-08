import { Handle, Position, NodeProps } from 'reactflow';
import { Fan, Wind } from 'lucide-react';

export function UnitNode({ data }: NodeProps) {
  const Icon = data.kind === 'supply' ? Wind : Fan;
  return (
    <div className="rounded-lg border-2 border-brand-700 bg-white px-3 py-2 shadow-md">
      <div className="flex items-center gap-2">
        <Icon size={16} className="text-brand-500" />
        <span className="text-sm font-semibold">{data.label}</span>
      </div>
      {data.flow && <p className="mt-0.5 font-mono text-caption text-text-secondary">{data.flow} м³/ч</p>}
      <Handle type="source" position={Position.Right} className="!bg-brand-500" />
    </div>
  );
}
