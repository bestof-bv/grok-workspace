import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider } from './store';
import { AppShell } from './AppShell';
import { ProgressStepper } from '../components/ProgressStepper';
import { Button } from '../components/Button';
import { ProjectsScreen } from '../screens/ProjectsScreen';
import { UploadScreen } from '../screens/UploadScreen';
import { SchemaScreen } from '../screens/SchemaScreen';
import { StepPrepare } from '../screens/StepPrepare';
import { StepCheck } from '../screens/StepCheck';
import { MeasurementsScreen } from '../screens/MeasurementsScreen';
import { BalancingScreen } from '../screens/BalancingScreen';
import { ReportScreen } from '../screens/ReportScreen';
import { ReportPreviewScreen } from '../screens/ReportPreviewScreen';

const STEPS = ['Подготовка', 'Проверка', 'Измерения', 'Балансировка', 'Отчёт'];
const STEP_PATHS = ['prepare', 'check', 'measurements', 'balancing', 'report'];

function WizardLayout() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const current = Math.max(0, STEP_PATHS.indexOf(pathname.split('/').pop() ?? ''));
  const isFirst = current === 0;
  const isLast = current === STEP_PATHS.length - 1;
  return (
    <AppShell>
      <header className="flex h-16 items-center border-b border-border-default bg-surface px-8">
        <ProgressStepper steps={STEPS} current={current} />
      </header>
      <div className="flex-1 overflow-auto"><Outlet /></div>
      <footer className="sticky bottom-0 flex justify-between border-t border-border-default bg-surface px-8 py-4">
        <Button variant="secondary" disabled={isFirst} onClick={() => nav(STEP_PATHS[current - 1])}>← Назад</Button>
        {!isLast && <Button variant="primary" onClick={() => nav(STEP_PATHS[current + 1])}>Далее →</Button>}
      </footer>
    </AppShell>
  );
}

export function AppRouter() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route path="/" element={<Navigate to="/projects" replace />} />
          <Route path="/projects" element={<ProjectsScreen />} />
          <Route path="/projects/:id/upload" element={<UploadScreen />} />
          <Route path="/projects/:id/schema" element={<SchemaScreen />} />
          <Route path="/projects/:id/wizard" element={<WizardLayout />}>
            <Route index element={<Navigate to="prepare" replace />} />
            <Route path="prepare" element={<StepPrepare />} />
            <Route path="check" element={<StepCheck />} />
            <Route path="measurements" element={<MeasurementsScreen />} />
            <Route path="balancing" element={<BalancingScreen />} />
            <Route path="report" element={<ReportScreen />} />
          </Route>
          <Route path="/report/:reportId" element={<ReportPreviewScreen />} />
          <Route path="*" element={<div className="p-8">404</div>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
