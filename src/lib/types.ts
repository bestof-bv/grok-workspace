export type NodeKind = 'unit' | 'main' | 'branch' | 'diffuser';
export type NodeStatus = 'ok' | 'warn' | 'bad' | 'neutral';

export interface Project { id: string; name: string; object: string; }
export interface ParsedData {
  systems: { id: string; kind: string; flow: number }[];
  rooms: { id: string; name: string; diffuser: string; flow: number }[];
}
export interface MeasurementRow { id: string; room: string; diffuser: string; design: number; actual: number; }
export interface SchemaNode {
  id: string; kind: NodeKind; label: string; system: string;
  x: number; y: number; design?: number; actual?: number; status: NodeStatus;
}
export interface SchemaEdge { id: string; source: string; target: string; system: string; }
export interface Schema { nodes: SchemaNode[]; edges: SchemaEdge[]; }
export interface ReportRecord {
  id: string; number: string; objectName: string; projectName: string;
  createdAt: string; signed: boolean; pdfUrl: string;
}
