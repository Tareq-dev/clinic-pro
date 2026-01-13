import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export function Select({ label, className = "", children, ...props }: Props) {
  return (
    <label className="block">
      {label ? <div className="mb-1 text-sm text-zinc-600 dark:text-zinc-300">{label}</div> : null}
      <select
        className={[
          "h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm",
          "focus:outline-none focus:ring-2 focus:ring-zinc-400/50",
          "dark:border-zinc-800 dark:bg-zinc-950 dark:focus:ring-zinc-600/60",
          className,
        ].join(" ")}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
