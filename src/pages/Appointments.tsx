import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Dialog } from "../components/ui/Dialog";
import { Badge } from "../components/ui/Badge";
import { useAppStore } from "../store/appStore";
import { Appointment } from "../store/types";
import { useDebounce } from "../hooks/useDebounce";
import { AppointmentForm } from "../features/appointments/AppointmentForm";
import { useToast } from "../components/ui/Toast";

export function Appointments() {
  const { state, dispatch } = useAppStore();
  const { push } = useToast();

  const [q, setQ] = React.useState("");
  const dq = useDebounce(q);

  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Appointment | null>(null);

  const patientOptions = state.patients.map((p) => ({
    id: p.id,
    name: p.name,
  }));

  const filtered = state.appointments
    .filter((a) =>
      `${a.patientName} ${a.doctor} ${a.chamber} ${a.status}`
        .toLowerCase()
        .includes(dq.toLowerCase())
    )
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const groups = filtered.reduce<Record<string, Appointment[]>>((acc, a) => {
    acc[a.date] = acc[a.date] || [];
    acc[a.date].push(a);
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xl font-semibold">Appointments</div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Schedule, reschedule, complete & cancel appointments
          </div>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          New Appointment
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div className="w-full md:max-w-sm">
            <Input
              label="Search"
              placeholder="patient / doctor / status..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Total: <span className="font-semibold">{filtered.length}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {Object.keys(groups).length === 0 ? (
            <div className="text-sm text-zinc-600 dark:text-zinc-300">
              No appointments found
            </div>
          ) : (
            Object.entries(groups).map(([date, items]) => (
              <div key={date} className="space-y-2">
                <div className="text-sm font-semibold">{date}</div>
                <div className="space-y-2">
                  {items.map((a) => (
                    <div
                      key={a.id}
                      className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800"
                    >
                      <div className="min-w-0">
                        <div className="font-medium truncate">
                          {a.time} • {a.patientName}
                        </div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400">
                          {a.doctor} • {a.chamber}{" "}
                          {a.reason ? `• ${a.reason}` : ""}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          tone={
                            a.status === "Completed"
                              ? "success"
                              : a.status === "Cancelled"
                              ? "danger"
                              : "neutral"
                          }
                        >
                          {a.status}
                        </Badge>

                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            setEditing(a);
                            setOpen(true);
                          }}
                        >
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => {
                            dispatch({
                              type: "DELETE_APPOINTMENT",
                              payload: { id: a.id },
                            });
                            push({
                              tone: "success",
                              message: "Appointment removed ✅",
                            });
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Dialog
        open={open}
        title={editing ? "Edit Appointment" : "New Appointment"}
        onClose={() => setOpen(false)}
      >
        <AppointmentForm
          initial={editing}
          patientOptions={patientOptions}
          onCancel={() => setOpen(false)}
          onSubmit={(a) => {
            dispatch({ type: "UPSERT_APPOINTMENT", payload: a });
            setOpen(false);
            push({
              tone: "success",
              message: editing
                ? "Appointment updated ✅"
                : "Appointment added ✅",
            });
          }}
        />
      </Dialog>
    </div>
  );
}
