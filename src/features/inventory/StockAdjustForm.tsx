import React from "react";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { InventoryItem } from "../../store/types";

export function StockAdjustForm({
  item,
  onSubmit,
  onCancel,
}: {
  item: InventoryItem;
  onSubmit: (updated: InventoryItem) => void;
  onCancel: () => void;
}) {
  const [delta, setDelta] = React.useState(0);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800">
        <div className="font-medium">{item.name}</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          SKU: {item.sku} • Current: {item.stock} {item.unit}
        </div>
      </div>

      <Input
        label="Stock change (+ add / - reduce)"
        type="number"
        value={delta}
        onChange={(e) => setDelta(Number(e.target.value))}
      />

      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() =>
            onSubmit({
              ...item,
              stock: Math.max(0, item.stock + delta),
              updatedAt: new Date().toISOString().slice(0, 10),
            })
          }
        >
          Apply
        </Button>
      </div>
    </div>
  );
}
