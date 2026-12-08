import { useParams } from 'react-router-dom';
import { useMeasurements } from '../lib/hooks';
import { DataTable } from '../components/DataTable';
import { SensorWidget } from '../components/SensorWidget';
import { StatusPill } from '../components/StatusPill';
import { AiBanner } from '../components/AiBanner';
import { Button } from '../components/Button';

export function MeasurementsScreen() {
  const { id = '' } = useParams();
  const { data: rows = [] } = useMeasurements(id);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-[1fr_320px] gap-4 p-8">
        <div className="space-y-4">
          <h2 className="text-h2">Шаг 3 · Измерения</h2>
          <DataTable rows={rows} />
        </div>
        <div className="space-y-4">
          <SensorWidget design={420} />
          <div className="card">
            <h3 className="text-h3 mb-3">Сводка</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><StatusPill status="ok">В норме</StatusPill><span className="font-mono">12</span></li>
              <li className="flex justify-between"><StatusPill status="warn">Пограничное</StatusPill><span className="font-mono">3</span></li>
              <li className="flex justify-between"><StatusPill status="bad">Брак</StatusPill><span className="font-mono">2</span></li>
            </ul>
          </div>
          <Button variant="primary" className="w-full">Зафиксировать</Button>
        </div>
      </div>
      <AiBanner message="На точке 02 отклонение +14% — проверьте заслонку." />
    </div>
  );
}
