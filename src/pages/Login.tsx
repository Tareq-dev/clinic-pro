import { Card, CardHeader, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import React from "react";
import { useAppStore } from "../store/appStore";
import { useToast } from "../components/ui/Toast";

export function Login() {
  const { dispatch } = useAppStore();
  const { push } = useToast();
  const [name, setName] = React.useState("Tarequl Islam");
  const [role, setRole] = React.useState<"Admin" | "Receptionist" | "Doctor">(
    "Admin"
  );

  return (
    <div className="min-h-full grid place-items-center p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-zinc-900 text-white grid place-items-center font-semibold dark:bg-white dark:text-zinc-900">
                A
              </div>
              <div>
                <div className="text-lg font-semibold">Ami Clinics</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">
                  Clinic / Chamber Management (Frontend)
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Select
              label="Role"
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
            >
              <option value="Admin">Admin</option>
              <option value="Receptionist">Receptionist</option>
              <option value="Doctor">Doctor</option>
            </Select>

            <Button
              className="w-full"
              onClick={() => {
                dispatch({ type: "LOGIN", payload: { name, role } });
                push({ tone: "success", message: "Logged in (dummy) ✅" });
              }}
            >
              Login
            </Button>

            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Note: এটা dummy auth. Real project এ token/api বসবে।
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
