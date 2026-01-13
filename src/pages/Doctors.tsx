import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

const doctors = [
  { name: "Dr. Hasan", dept: "Medicine", chambers: ["Mirpur", "Dhanmondi"] },
  { name: "Dr. Nabila", dept: "Cardiology", chambers: ["Uttara"] },
  { name: "Dr. Rahim", dept: "Orthopedics", chambers: ["Mirpur"] },
];

export function Doctors() {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-xl font-semibold">Doctors & Chamber</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Doctor list & dummy chamber schedules
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Doctors</div>
          </CardHeader>
          <CardContent className="space-y-3">
            {doctors.map((d) => (
              <div
                key={d.name}
                className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800"
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">{d.name}</div>
                  <Badge tone="neutral">{d.dept}</Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {d.chambers.map((c) => (
                    <Badge key={c} tone="success">
                      Chamber: {c}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">
              Chamber Schedule (Dummy)
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="font-medium">Chamber - Mirpur</div>
              <div className="text-zinc-500 dark:text-zinc-400">
                Sat-Thu • 10:00 - 14:00
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="font-medium">Chamber - Dhanmondi</div>
              <div className="text-zinc-500 dark:text-zinc-400">
                Sun-Tue • 16:00 - 20:00
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="font-medium">Chamber - Uttara</div>
              <div className="text-zinc-500 dark:text-zinc-400">
                Fri-Sun • 09:30 - 12:30
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
