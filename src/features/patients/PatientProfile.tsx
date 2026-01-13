import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useAppStore } from "../../store/appStore";

export function PatientProfile({ patientId }: { patientId: string }) {
  const { state } = useAppStore();
  const p = state.patients.find((x) => x.id === patientId);
  if (!p) return null;

  const appts = state.appointments.filter((a) => a.patientId === p.id);
  const invoices = state.invoices.filter((i) => i.patientId === p.id);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-lg font-semibold">{p.name}</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                {p.phone} • {p.gender} • Age {p.age}
              </div>
            </div>
            <Badge tone="neutral">{p.id}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Address:</span>{" "}
            {p.address || "-"}
          </div>
          <div className="text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Created:</span>{" "}
            {p.createdAt}
          </div>
          <div className="text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Notes:</span>{" "}
            {p.notes || "-"}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Appointment History</div>
          </CardHeader>
          <CardContent className="space-y-2">
            {appts.length === 0 ? (
              <div className="text-sm text-zinc-600 dark:text-zinc-300">
                No appointments
              </div>
            ) : (
              appts.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 p-2 dark:border-zinc-800"
                >
                  <div className="text-sm">
                    {a.date} • {a.time} • {a.doctor}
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
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Billing History</div>
          </CardHeader>
          <CardContent className="space-y-2">
            {invoices.length === 0 ? (
              <div className="text-sm text-zinc-600 dark:text-zinc-300">
                No invoices
              </div>
            ) : (
              invoices.map((i) => (
                <div
                  key={i.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 p-2 dark:border-zinc-800"
                >
                  <div className="text-sm">
                    {i.date} • {i.id}
                  </div>
                  <Badge tone={i.status === "Paid" ? "success" : "warning"}>
                    {i.status}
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
