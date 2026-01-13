import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Dialog } from "../components/ui/Dialog";
import { Badge } from "../components/ui/Badge";
import { Table, TBody, TD, TH, THead } from "../components/ui/Table";
import { useAppStore } from "../store/appStore";
import { Invoice } from "../store/types";
import { money } from "../utils/format";
import { InvoiceForm } from "../features/billing/InvoiceForm";
import { useToast } from "../components/ui/Toast";

export function Billing() {
  const { state, dispatch } = useAppStore();
  const { push } = useToast();

  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Invoice | null>(null);

  const patientOptions = state.patients.map((p) => ({
    id: p.id,
    name: p.name,
  }));

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xl font-semibold">Billing</div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Invoices, due & paid
          </div>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          New Invoice
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold">Invoices</div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <THead>
              <TH>ID</TH>
              <TH>Patient</TH>
              <TH>Date</TH>
              <TH>Amount</TH>
              <TH>Status</TH>
              <TH>Actions</TH>
            </THead>
            <TBody>
              {state.invoices.map((i) => (
                <tr
                  key={i.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-950"
                >
                  <TD>{i.id}</TD>
                  <TD><span className="font-medium">{i.patientName}</span></TD>
                  <TD>{i.date}</TD>
                  <TD>{money(i.amount)}</TD>
                  <TD>
                    <Badge tone={i.status === "Paid" ? "success" : "warning"}>
                      {i.status}
                    </Badge>
                  </TD>
                  <TD>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setEditing(i);
                        setOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                  </TD>
                </tr>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={open}
        title={editing ? "Edit Invoice" : "New Invoice"}
        onClose={() => setOpen(false)}
      >
        <InvoiceForm
          initial={editing}
          patientOptions={patientOptions}
          onCancel={() => setOpen(false)}
          onSubmit={(i) => {
            dispatch({ type: "UPSERT_INVOICE", payload: i });
            setOpen(false);
            push({
              tone: "success",
              message: editing ? "Invoice updated ✅" : "Invoice created ✅",
            });
          }}
        />
      </Dialog>
    </div>
  );
}
