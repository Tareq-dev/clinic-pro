import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { useAppStore } from "../store/appStore";
import { Badge } from "../components/ui/Badge";
import { money } from "../utils/format";

function Stat({
  title,
  value,
  sub,
}: {
  title: string;
  value: string;
  sub: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">{sub}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  );
}

export function Dashboard() {
  const { state } = useAppStore();

  const today = "2026-01-13";
  const todayAppts = state.appointments.filter((a) => a.date === today);
  const due = state.invoices
    .filter((i) => i.status === "Due")
    .reduce((s, i) => s + i.amount, 0);
  const paid = state.invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + i.amount, 0);
  const lowStock = state.inventory.filter((it) => it.stock < it.minStock);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xl font-semibold">Dashboard</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Overview of patients, appointments, billing & inventory
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Stat
          title="Total Patients"
          value={String(state.patients.length)}
          sub="All registered"
        />
        <Stat
          title="Today's Appointments"
          value={String(todayAppts.length)}
          sub="Scheduled & completed"
        />
        <Stat
          title="Paid Revenue"
          value={money(paid)}
          sub="Collected invoices"
        />
        <Stat title="Due Amount" value={money(due)} sub="Pending invoices" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div className="text-sm font-semibold">Recent Appointments</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Latest 6 items
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {state.appointments.slice(0, 6).map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{a.patientName}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {a.date} • {a.time} • {a.doctor}
                  </div>
                </div>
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
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Inventory Alerts</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Low stock items
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {lowStock.length === 0 ? (
              <div className="text-sm text-zinc-600 dark:text-zinc-300">
                All good ✅
              </div>
            ) : (
              lowStock.map((it) => (
                <div
                  key={it.id}
                  className="flex items-center justify-between rounded-xl bg-zinc-50 p-2 dark:bg-zinc-950"
                >
                  <div className="text-sm">{it.name}</div>
                  <Badge tone="warning">
                    {it.stock}/{it.minStock}
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
