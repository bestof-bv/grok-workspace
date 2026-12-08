import { StatusPill } from '../components/StatusPill';

const SYSTEMS = [
  { id: 'В1', design: 4200, actual: 4180 },
  { id: 'В2', design: 3800, actual: 3900 },
  { id: 'В3', design: 4100, actual: 4085 },
  { id: 'В4', design: 2600, actual: 2620 },
];

export function StepCheck() {
  return (
    <div className="p-8">
      <h2 className="text-h2 mb-6">Шаг 2 · Проверка</h2>
      <div className="card max-w-3xl">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left text-caption text-text-secondary">Система</th>
              <th className="px-3 py-2 text-right text-caption text-text-secondary">Проект</th>
              <th className="px-3 py-2 text-right text-caption text-text-secondary">Факт</th>
              <th className="px-3 py-2 text-left text-caption text-text-secondary">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {SYSTEMS.map((s) => {
              const d = ((s.actual - s.design) / s.design) * 100;
              const st = Math.abs(d) <= 5 ? 'ok' : Math.abs(d) <= 10 ? 'warn' : 'bad';
              return (
                <tr key={s.id}>
                  <td className="px-3 py-2 font-medium">{s.id}</td>
                  <td className="px-3 py-2 text-right font-mono">{s.design}</td>
                  <td className="px-3 py-2 text-right font-mono">{s.actual}</td>
                  <td className="px-3 py-2"><StatusPill status={st}>{st==='ok'?'Норма':st==='warn'?'Пограничное':'Брак'}</StatusPill></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
