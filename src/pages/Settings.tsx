import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useAppStore } from "../store/appStore";
import { Toggle } from "../components/ui/Toggle";
import { useToast } from "../components/ui/Toast";

export function Settings() {
  const { state, dispatch } = useAppStore();
  const { push } = useToast();

  const [clinicName, setClinicName] = React.useState(state.settings.clinicName);
  const [address, setAddress] = React.useState(state.settings.address);
  const [phone, setPhone] = React.useState(state.settings.phone);
  const [start, setStart] = React.useState(state.settings.workingHours.start);
  const [end, setEnd] = React.useState(state.settings.workingHours.end);

  const isDark = state.settings.theme === "dark";

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xl font-semibold">Settings</div>
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Clinic profile & preferences
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Clinic Info</div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              label="Clinic name"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
            />
            <Input
              label="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <Input
              label="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Working start"
                type="time"
                value={start}
                onChange={(e) => setStart(e.target.value)}
              />
              <Input
                label="Working end"
                type="time"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
              />
            </div>

            <Button
              onClick={() => {
                dispatch({
                  type: "UPDATE_SETTINGS",
                  payload: {
                    clinicName: clinicName.trim() || "Ami Clinics",
                    address: address.trim(),
                    phone: phone.trim(),
                    workingHours: { start, end },
                  },
                });
                push({ tone: "success", message: "Settings saved ✅" });
              }}
            >
              Save Settings
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="text-sm font-semibold">Preferences</div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Toggle
              label="Dark mode"
              checked={isDark}
              onChange={(v) =>
                dispatch({ type: "SET_THEME", payload: v ? "dark" : "light" })
              }
            />
            <div className="text-sm text-zinc-600 dark:text-zinc-300">
              Data persistence:{" "}
              <span className="font-semibold">LocalStorage</span> (dummy)
            </div>

            <Button
              variant="danger"
              onClick={() => {
                localStorage.removeItem("ami_clinic_state_v1");
                window.location.reload();
              }}
            >
              Reset All Dummy Data
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
