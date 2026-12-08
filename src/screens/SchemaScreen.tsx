import { useMemo, useState } from 'react';
import ReactFlow, { Background, Controls, MiniMap, Node, NodeMouseHandler } from 'reactflow';
import { useNavigate, useParams } from 'react-router-dom';
import { useSchema } from '../lib/hooks';
import { AppShell } from '../app/AppShell';
import { Button } from '../components/Button';
import { StatusPill } from '../components/StatusPill';
import { UnitNode } from '../components/schema/UnitNode';
import { DiffuserNode } from '../components/schema/DiffuserNode';
import type { SchemaNode } from '../lib/types';

const nodeTypes = { unit: UnitNode, diffuser: DiffuserNode };

export function SchemaScreen() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const { data, isLoading } = useSchema(id);
  const [selected, setSelected] = useState<SchemaNode | null>(null);

  const nodes: Node[] = useMemo(() => {
    if (!data) return [];
    return data.nodes.map((n) => ({
      id: n.id,
      type: n.kind === 'diffuser' ? 'diffuser' : 'unit',
      position: { x: n.x, y: n.y },
      data: n,
    }));
  }, [data]);

  const edges = useMemo(() => {
    if (!data) return [];
    return data.edges.map((e) => ({
      id: e.id, source: e.source, target: e.target,
      animated: true, style: { stroke: 'var(--brand-300)', strokeWidth: 2 },
    }));
  }, [data]);

  const onNodeClick: NodeMouseHandler = (_, node) => {
    setSelected(data?.nodes.find((n) => n.id === node.id) ?? null);
  };

  if (isLoading) return <AppShell><div className="p-8">Загрузка…</div></AppShell>;

  return (
    <AppShell>
      <header className="flex h-16 items-center justify-between border-b border-border-default bg-surface px-8">
        <h1 className="text-h2">Схема систем</h1>
        <div className="flex items-center gap-2">
          <StatusPill status="ok">Норма</StatusPill>
          <StatusPill status="warn">Пограничное</StatusPill>
          <StatusPill status="bad">Брак</StatusPill>
        </div>
      </header>
      <div className="grid flex-1 grid-cols-[1fr_320px]">
        <div className="relative min-h-[500px] bg-gray-100">
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodeClick={onNodeClick} fitView>
            <Background gap={20} color="#C9D3D8" />
            <Controls position="bottom-left" />
            <MiniMap position="bottom-right" pannable />
          </ReactFlow>
        </div>
        <aside className="border-l border-border-default bg-surface p-5">
          {!selected ? (
            <p className="text-sm text-text-secondary">Выберите узел на схеме.</p>
          ) : (
            <div className="space-y-4">
              <h3 className="text-h3">{selected.label}</h3>
              <p className="text-caption text-text-secondary">Система {selected.system}</p>
              <StatusPill status={selected.status === 'neutral' ? 'info' : selected.status}>
                {selected.status === 'ok' ? 'В норме' : selected.status === 'warn' ? 'Пограничное' : selected.status === 'bad' ? 'Брак' : '—'}
              </StatusPill>
              <Button variant="primary" size="m" className="w-full"
                onClick={() => nav(`/projects/${id}/wizard/measurements`)}>
                К балансировке →
              </Button>
            </div>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
