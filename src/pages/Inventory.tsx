import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Dialog } from "../components/ui/Dialog";
import { Table, TBody, TD, TH, THead } from "../components/ui/Table";
import { useAppStore } from "../store/appStore";
import { InventoryItem } from "../store/types";
import { StockAdjustForm } from "../features/inventory/StockAdjustForm";
import { useToast } from "../components/ui/Toast";

export function Inventory() {
  const { state, dispatch } = useAppStore();
  const { push } = useToast();

  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<InventoryItem | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xl font-semibold">Inventory</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Stock levels & low stock alerts
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold">Items</div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <THead>
              <TH>Name</TH>
              <TH>SKU</TH>
              <TH>Stock</TH>
              <TH>Status</TH>
              <TH>Actions</TH>
            </THead>
            <TBody>
              {state.inventory.map((it) => {
                const low = it.stock < it.minStock;
                return (
                  <tr
                    key={it.id}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-950"
                  >
                    <TD><span className="font-medium">{it.name}</span></TD>
                    <TD>{it.sku}</TD>
                    <TD>
                      {it.stock} {it.unit}
                    </TD>
                    <TD>
                      {low ? (
                        <Badge tone="warning">Low</Badge>
                      ) : (
                        <Badge tone="success">OK</Badge>
                      )}
                    </TD>
                    <TD>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setActive(it);
                          setOpen(true);
                        }}
                      >
                        Adjust
                      </Button>
                    </TD>
                  </tr>
                );
              })}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} title="Adjust Stock" onClose={() => setOpen(false)}>
        {active ? (
          <StockAdjustForm
            item={active}
            onCancel={() => setOpen(false)}
            onSubmit={(updated) => {
              dispatch({ type: "UPSERT_INVENTORY", payload: updated });
              setOpen(false);
              push({ tone: "success", message: "Stock updated ✅" });
            }}
          />
        ) : null}
      </Dialog>
    </div>
  );
}
