import { Button } from "./Button";

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-zinc-700 dark:text-zinc-200">{label}</div>
      <Button variant="secondary" size="sm" onClick={() => onChange(!checked)}>
        {checked ? "On" : "Off"}
      </Button>
    </div>
  );
}
