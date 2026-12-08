export function ProgressStepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-3">
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'todo';
        return (
          <li key={label} className="flex items-center gap-2">
            <span className={`flex h-8 w-8 items-center justify-center rounded-full text-caption font-semibold transition ${
              state === 'done' ? 'bg-brand-500 text-white' :
              state === 'active' ? 'border-2 border-brand-500 text-brand-500 bg-white ring-4 ring-brand-100' :
              'border border-gray-300 text-text-secondary bg-white'
            }`}>
              {state === 'done' ? '✓' : i + 1}
            </span>
            <span className={`text-sm ${state === 'active' ? 'font-semibold text-text-primary' : 'text-text-secondary'}`}>{label}</span>
            {i < steps.length - 1 && <span className={`h-px w-8 ${i < current ? 'bg-brand-500' : 'bg-gray-300'}`} />}
          </li>
        );
      })}
    </ol>
  );
}
