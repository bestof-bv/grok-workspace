import { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';
import type { Project, MeasurementRow, ParsedData } from '../lib/types';

export interface AppState {
  project: Project | null;
  parsed: ParsedData;
  measurements: MeasurementRow[];
}
type Action =
  | { type: 'setProject'; payload: Project | null }
  | { type: 'setParsed'; payload: ParsedData }
  | { type: 'setMeasurements'; payload: MeasurementRow[] };

const initial: AppState = {
  project: null,
  parsed: { systems: [], rooms: [] },
  measurements: [],
};

function reducer(state: AppState, a: Action): AppState {
  switch (a.type) {
    case 'setProject': return { ...state, project: a.payload };
    case 'setParsed': return { ...state, parsed: a.payload };
    case 'setMeasurements': return { ...state, measurements: a.payload };
    default: return state;
  }
}

const Ctx = createContext<[AppState, Dispatch<Action>] | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [s, d] = useReducer(reducer, initial);
  return <Ctx.Provider value={[s, d]}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp outside AppProvider');
  return c;
}
