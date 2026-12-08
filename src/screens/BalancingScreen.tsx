import { useParams } from 'react-router-dom';
import { useMeasurements } from '../lib/hooks';
import { KpiCard } from '../components/KpiCard';
import { DataTable } from '../components/DataTable';
import { BalancingSlider } from '../components/BalancingSlider';
import { AiBanner } from '../components/AiBanner';

export function BalancingScreen() {
  const { id = '' } = useParams();
  const { data: rows = [] } = useMeasurements(id);
  return (
    <div className="space-y-4 p-8">
      <h2 className="text-h2">Шаг 4 · Балансировка</h2>
      <div className="grid grid-cols-4 gap-4">
        <KpiCard label="Средн. Δ" value="−2.4" unit="%" delta={-1.1} trend="down" />
        <KpiCard label="Вне нормы" value="5" delta={2} trend="up" />
        <KpiCard label="До нормы" value="~12" unit="мин" />
        <KpiCard label="Систем" value="4/4" />
      </div>
      <DataTable rows={rows} />
      <div className="grid grid-cols-2 gap-4">
        <BalancingSlider diffuserId="Д-02" design={380} initial={65} />
        <BalancingSlider diffuserId="Д-07" design={260} initial={35} />
      </div>
      <AiBanner message="5 точек вне допуска. Применить 2 рекомендации?" />
    </div>
  );
}
