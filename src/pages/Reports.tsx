import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { useAppStore } from "../store/appStore";
import { money } from "../utils/format";

export function Reports() {
  const { state } = useAppStore();

  const totalPatients = state.patients.length;
  const totalAppointments = state.appointments.length;
  const completed = state.appointments.filter(
    (a) => a.status === "Completed"
  ).length;

  const paid = state.invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + i.amount, 0);
  const due = state.invoices
    .filter((i) => i.status === "Due")
    .reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xl font-semibold">Reports</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Summary overview (dummy)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Patients</div>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <div>
              Total registered:{" "}
              <span className="font-semibold">{totalPatients}</span>
            </div>
            <div>
              New this week:{" "}
              <span className="font-semibold">
                {Math.min(3, totalPatients)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Appointments</div>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <div>
              Total: <span className="font-semibold">{totalAppointments}</span>
            </div>
            <div>
              Completed: <span className="font-semibold">{completed}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Billing</div>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <div>
              Paid: <span className="font-semibold">{money(paid)}</span>
            </div>
            <div>
              Due: <span className="font-semibold">{money(due)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="text-sm font-semibold">Note</div>
        </CardHeader>
        <CardContent className="text-sm text-zinc-600 dark:text-zinc-300">
          Real project এ এখানে analytics charts, export CSV/PDF, date-range
          filters, এবং server-side reporting বসবে।
        </CardContent>
      </Card>
    </div>
  );
}
