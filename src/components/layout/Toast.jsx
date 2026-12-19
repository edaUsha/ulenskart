import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2 pointer-events-none" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-in bg-ink text-white px-4 py-2.5 text-[11px] uppercase tracking-[0.06em] font-medium border border-ink">
          {t.msg}
        </div>
      ))}
    </div>
  );
}
