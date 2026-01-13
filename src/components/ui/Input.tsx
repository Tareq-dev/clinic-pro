import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
};

export function Input({ label, hint, className = "", ...props }: Props) {
  return (
    <label className="block">
      {label ? <div className="mb-1 text-sm text-zinc-600 dark:text-zinc-300">{label}</div> : null}
      <input
        className={[
          "h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm",
          "focus:outline-none focus:ring-2 focus:ring-zinc-400/50",
          "dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-600/60",
          className,
        ].join(" ")}
        {...props}
      />
      {hint ? <div className="mt-1 text-xs text-zinc-500">{hint}</div> : null}
    </label>
  );
}
