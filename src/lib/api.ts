import type { Project, ParsedData, MeasurementRow, Schema, ReportRecord } from './types';
import { MOCK_PROJECTS, MOCK_PARSED, MOCK_MEASUREMENTS, MOCK_SCHEMA } from './mock-data';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface CreateReportPayload {
  rows: MeasurementRow[];
  meanDelta: number;
  outOfTolerance: number;
  signed: boolean;
  projectName: string;
  objectName: string;
}

export const api = {
  async listProjects(): Promise<Project[]> {
    if (USE_MOCK) { await delay(250); return MOCK_PROJECTS; }
    return (await fetch('/projects')).json();
  },
  async parseFiles(_p: string, _f: File[]): Promise<ParsedData> {
    if (USE_MOCK) { await delay(1500); return MOCK_PARSED; }
    throw new Error('not implemented');
  },
  async getSchema(_p: string): Promise<Schema> {
    if (USE_MOCK) { await delay(300); return MOCK_SCHEMA; }
    throw new Error('not implemented');
  },
  async getMeasurements(_p: string): Promise<MeasurementRow[]> {
    if (USE_MOCK) { await delay(250); return MOCK_MEASUREMENTS; }
    throw new Error('not implemented');
  },
  async createReport(_p: string, payload: CreateReportPayload): Promise<ReportRecord> {
    if (USE_MOCK) {
      await delay(700);
      const id = `r${Date.now()}`;
      return {
        id,
        number: `RPT-2026-${String(Math.floor(Math.random()*9000)+1000)}`,
        objectName: payload.objectName,
        projectName: payload.projectName,
        createdAt: new Date().toLocaleDateString('ru-RU'),
        signed: payload.signed,
        pdfUrl: `/report/report.html?demo=1`,
      };
    }
    throw new Error('not implemented');
  },
  async getReport(id: string): Promise<ReportRecord> {
    if (USE_MOCK) {
      await delay(250);
      return {
        id,
        number: `RPT-2026-${id.slice(-4)}`,
        objectName: 'БЦ «Полюс», 3 этаж',
        projectName: 'Офис «Север»',
        createdAt: new Date().toLocaleDateString('ru-RU'),
        signed: true,
        pdfUrl: `/report/report.html?demo=1`,
      };
    }
    throw new Error('not implemented');
  },
};
