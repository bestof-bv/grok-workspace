import type { Project, ParsedData, MeasurementRow, Schema } from './types';

export const MOCK_PROJECTS: Project[] = [
  { id: 'p1', name: 'Офис «Север»', object: 'БЦ «Полюс», 3 этаж' },
  { id: 'p2', name: 'Склад «Логистик»', object: 'Терминал B' },
  { id: 'p3', name: 'Школа №42', object: 'Корпус A' },
];

export const MOCK_PARSED: ParsedData = {
  systems: [
    { id: 'В1', kind: 'supply', flow: 4200 },
    { id: 'В2', kind: 'supply', flow: 3800 },
    { id: 'В3', kind: 'exhaust', flow: 4100 },
    { id: 'В4', kind: 'exhaust', flow: 2600 },
  ],
  rooms: [
    { id: '101', name: 'Кабинет', diffuser: 'Д-14', flow: 420 },
    { id: '102', name: 'Кабинет', diffuser: 'Д-15', flow: 380 },
    { id: '103', name: 'Опенспейс', diffuser: 'Д-16', flow: 500 },
  ],
};

export const MOCK_MEASUREMENTS: MeasurementRow[] = [
  { id:'01', room:'101', diffuser:'Д-14', design:420, actual:418 },
  { id:'02', room:'102', diffuser:'Д-15', design:380, actual:392 },
  { id:'03', room:'103', diffuser:'Д-16', design:500, actual:485 },
  { id:'04', room:'104', diffuser:'Д-17', design:260, actual:259 },
  { id:'05', room:'105', diffuser:'Д-18', design:420, actual:421 },
  { id:'06', room:'106', diffuser:'Д-19', design:300, actual:296 },
  { id:'07', room:'107', diffuser:'Д-20', design:380, actual:380 },
  { id:'08', room:'108', diffuser:'Д-21', design:450, actual:478 },
  { id:'09', room:'109', diffuser:'Д-22', design:320, actual:245 },
];

export const MOCK_SCHEMA: Schema = {
  nodes: [
    { id:'u1', kind:'unit', label:'П-1', system:'В1', x:20, y:140, design:4200, status:'ok' },
    { id:'u2', kind:'unit', label:'В-1', system:'В3', x:20, y:320, design:4100, status:'ok' },
    { id:'d1', kind:'diffuser', label:'101 · Д-14', system:'В1', x:260, y:40, design:420, actual:418, status:'ok' },
    { id:'d2', kind:'diffuser', label:'102 · Д-15', system:'В1', x:260, y:120, design:380, actual:392, status:'ok' },
    { id:'d3', kind:'diffuser', label:'103 · Д-16', system:'В1', x:260, y:200, design:500, actual:485, status:'ok' },
    { id:'d4', kind:'diffuser', label:'104 · Д-17', system:'В1', x:260, y:280, design:260, actual:259, status:'ok' },
    { id:'d5', kind:'diffuser', label:'108 · Д-21', system:'В3', x:260, y:360, design:450, actual:478, status:'warn' },
    { id:'d6', kind:'diffuser', label:'109 · Д-22', system:'В3', x:260, y:440, design:320, actual:245, status:'bad' },
  ],
  edges: [
    { id:'e1', source:'u1', target:'d1', system:'В1' },
    { id:'e2', source:'u1', target:'d2', system:'В1' },
    { id:'e3', source:'u1', target:'d3', system:'В1' },
    { id:'e4', source:'u1', target:'d4', system:'В1' },
    { id:'e5', source:'u2', target:'d5', system:'В3' },
    { id:'e6', source:'u2', target:'d6', system:'В3' },
  ],
};
