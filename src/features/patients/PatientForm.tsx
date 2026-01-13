import React from "react";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { Patient } from "../../store/types";
import { makeId } from "../../utils/id";
import { todayISO } from "../../utils/date";

export function PatientForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Patient | null;
  onSubmit: (p: Patient) => void;
  onCancel: () => void;
}) {
  const [name, setName] = React.useState(initial?.name ?? "");
  const [phone, setPhone] = React.useState(initial?.phone ?? "");
  const [age, setAge] = React.useState(initial?.age ?? 0);
  const [gender, setGender] = React.useState<Patient["gender"]>(
    initial?.gender ?? "Male"
  );
  const [address, setAddress] = React.useState(initial?.address ?? "");
  const [notes, setNotes] = React.useState(initial?.notes ?? "");

  const canSave = name.trim().length >= 2 && phone.trim().length >= 6;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input
          label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <Input
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
        <Select
          label="Gender"
          value={gender}
          onChange={(e) => setGender(e.target.value as any)}
        >
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </Select>
      </div>

      <Input
        label="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <Input
        label="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() =>
            onSubmit({
              id: initial?.id ?? makeId("P"),
              createdAt: initial?.createdAt ?? todayISO(),
              name: name.trim(),
              phone: phone.trim(),
              age,
              gender,
              address: address.trim(),
              notes: notes.trim() || undefined,
            })
          }
          disabled={!canSave}
        >
          Save Patient
        </Button>
      </div>
    </div>
  );
}
