import React from "react";

type ToastItem = {
  id: string;
  message: string;
  tone?: "neutral" | "success" | "danger";
};

const ToastCtx = React.createContext<{
  push: (t: Omit<ToastItem, "id">) => void;
} | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const push = (t: Omit<ToastItem, "id">) => {
    const id = String(Date.now()) + Math.random().toString(16).slice(2);
    const item: ToastItem = { id, ...t };
    setItems((p) => [item, ...p].slice(0, 3));
    setTimeout(() => setItems((p) => p.filter((x) => x.id !== id)), 2600);
  };

  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed right-3 top-3 z-[60] flex w-[calc(100%-24px)] max-w-sm flex-col gap-2">
        {items.map((t) => (
          <div
            key={t.id}
            className={[
              "rounded-2xl border px-4 py-3 text-sm shadow-soft",
              "bg-white border-zinc-200 text-zinc-900",
              "dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100",
              t.tone === "success"
                ? "border-emerald-300 dark:border-emerald-900"
                : "",
              t.tone === "danger" ? "border-red-300 dark:border-red-900" : "",
            ].join(" ")}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
