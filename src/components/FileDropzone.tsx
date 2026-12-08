import { useRef, useState, DragEvent, ChangeEvent } from 'react';
import { UploadCloud } from 'lucide-react';

export function FileDropzone({ onAdd }: { onAdd: (files: File[]) => void }) {
  const [drag, setDrag] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    onAdd(Array.from(e.dataTransfer.files));
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) onAdd(Array.from(e.target.files));
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
      onClick={() => ref.current?.click()}
      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 transition ${
        drag ? 'border-brand-500 bg-brand-100/50' : 'border-gray-300 bg-white hover:border-brand-300'
      }`}
    >
      <UploadCloud size={32} className="text-brand-500" />
      <p className="text-body-m font-medium">Перетащите планы сюда</p>
      <p className="text-caption text-text-secondary">DWG, PDF, PNG, XLSX</p>
      <input ref={ref} type="file" multiple accept=".dwg,.pdf,.png,.xlsx" onChange={handleChange} className="hidden" />
    </div>
  );
}
