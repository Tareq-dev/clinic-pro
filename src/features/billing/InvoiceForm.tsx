import React from "react";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { Invoice, InvoiceStatus } from "../../store/types";
import { makeId } from "../../utils/id";
import { todayISO } from "../../utils/date";

export function InvoiceForm({
  initial,
  patientOptions,
  onSubmit,
  onCancel,
}: {
  initial?: Invoice | null;
  patientOptions: { id: string; name: string }[];
  onSubmit: (i: Invoice) => void;
  onCancel: () => void;
}) {
  const [patientId, setPatientId] = React.useState(
    initial?.patientId ?? patientOptions[0]?.id ?? ""
  );
  const [date, setDate] = React.useState(initial?.date ?? todayISO());
  const [status, setStatus] = React.useState<InvoiceStatus>(
    initial?.status ?? "Due"
  );

  const [items, setItems] = React.useState<{ title: string; price: number }[]>(
    initial?.items ?? [{ title: "Consultation", price: 800 }]
  );

  const patientName =
    patientOptions.find((p) => p.id === patientId)?.name ?? "Unknown";
  const amount = items.reduce((s, it) => s + (Number(it.price) || 0), 0);

  const canSave = Boolean(patientId) && items.length > 0 && amount > 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Select
          label="Patient"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        >
          {patientOptions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.id})
            </option>
          ))}
        </Select>

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
        >
          <option value="Due">Due</option>
          <option value="Paid">Paid</option>
        </Select>

        <Input
          label="Invoice date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input label="Total amount" value={String(amount)} readOnly />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-semibold">Items</div>
        {items.map((it, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 md:grid-cols-[1fr_140px_80px] gap-2"
          >
            <Input
              label={idx === 0 ? "Title" : undefined}
              value={it.title}
              onChange={(e) => {
                const v = e.target.value;
                setItems((p) =>
                  p.map((x, i) => (i === idx ? { ...x, title: v } : x))
                );
              }}
            />
            <Input
              label={idx === 0 ? "Price" : undefined}
              type="number"
              value={it.price}
              onChange={(e) => {
                const v = Number(e.target.value);
                setItems((p) =>
                  p.map((x, i) => (i === idx ? { ...x, price: v } : x))
                );
              }}
            />
            <div className="flex items-end">
              <Button
                size="sm"
                variant="danger"
                className="w-full"
                onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}
                disabled={items.length <= 1}
              >
                Remove
              </Button>
            </div>
          </div>
        ))}

        <Button
          variant="secondary"
          onClick={() => setItems((p) => [...p, { title: "Test", price: 300 }])}
        >
          Add Item
        </Button>
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          disabled={!canSave}
          onClick={() =>
            onSubmit({
              id: initial?.id ?? makeId("INV"),
              patientId,
              patientName,
              date,
              status,
              items: items.map((x) => ({
                title: x.title.trim() || "Item",
                price: Number(x.price) || 0,
              })),
              amount,
            })
          }
        >
          Save Invoice
        </Button>
      </div>
    </div>
  );
}
