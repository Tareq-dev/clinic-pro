import React from "react";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { Appointment, AppointmentStatus } from "../../store/types";
import { makeId } from "../../utils/id";
import { todayISO } from "../../utils/date";

export function AppointmentForm({
  initial,
  patientOptions,
  onSubmit,
  onCancel,
}: {
  initial?: Appointment | null;
  patientOptions: { id: string; name: string }[];
  onSubmit: (a: Appointment) => void;
  onCancel: () => void;
}) {
  const [patientId, setPatientId] = React.useState(
    initial?.patientId ?? patientOptions[0]?.id ?? ""
  );
  const [doctor, setDoctor] = React.useState(initial?.doctor ?? "Dr. Hasan");
  const [chamber, setChamber] = React.useState(
    initial?.chamber ?? "Chamber - Mirpur"
  );
  const [date, setDate] = React.useState(initial?.date ?? todayISO());
  const [time, setTime] = React.useState(initial?.time ?? "10:00");
  const [status, setStatus] = React.useState<AppointmentStatus>(
    initial?.status ?? "Scheduled"
  );
  const [reason, setReason] = React.useState(initial?.reason ?? "");

  const patientName =
    patientOptions.find((p) => p.id === patientId)?.name ?? "Unknown";
  const canSave =
    Boolean(patientId) && doctor.trim().length > 1 && chamber.trim().length > 1;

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
          label="Doctor"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        >
          <option value="Dr. Hasan">Dr. Hasan</option>
          <option value="Dr. Nabila">Dr. Nabila</option>
          <option value="Dr. Rahim">Dr. Rahim</option>
        </Select>

        <Select
          label="Chamber"
          value={chamber}
          onChange={(e) => setChamber(e.target.value)}
        >
          <option value="Chamber - Mirpur">Chamber - Mirpur</option>
          <option value="Chamber - Dhanmondi">Chamber - Dhanmondi</option>
          <option value="Chamber - Uttara">Chamber - Uttara</option>
        </Select>

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
        >
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </Select>

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input
          label="Time"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <Input
        label="Reason (optional)"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          disabled={!canSave}
          onClick={() =>
            onSubmit({
              id: initial?.id ?? makeId("A"),
              patientId,
              patientName,
              doctor,
              chamber,
              date,
              time,
              status,
              reason: reason.trim() || undefined,
            })
          }
        >
          Save Appointment
        </Button>
      </div>
    </div>
  );
}
