import { useRequestIndicator } from "@/shared/hooks/useRequestActivity";

/**
 * Тонка смужка вгорі екрана, поки йде будь-який запит до API.
 * Це загальний сигнал «застосунок працює» для дій, у яких немає свого
 * індикатора; кнопки й списки показують свій стан окремо.
 */
export default function GlobalLoadingBar() {
  const isVisible = useRequestIndicator();

  if (!isVisible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden bg-(--light-grey)"
    >
      <span className="sr-only">Завантаження</span>
      <span className="loading-bar block h-full w-2/5 bg-(--red)" />
    </div>
  );
}
