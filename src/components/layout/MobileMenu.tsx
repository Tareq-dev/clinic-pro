import { Sidebar } from "./Sidebar";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-[86%] max-w-xs p-3">
        <div className="h-full overflow-auto rounded-2xl">
          <div className="mb-3 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm font-semibold">Menu</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Tap outside to close
            </div>
          </div>
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
