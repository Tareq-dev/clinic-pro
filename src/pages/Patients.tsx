import React from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Dialog } from "../components/ui/Dialog";
import { Table, TBody, TD, TH, THead } from "../components/ui/Table";
import { Pagination } from "../components/ui/Pagination";
import { useDebounce } from "../hooks/useDebounce";
import { useAppStore } from "../store/appStore";
import { Patient } from "../store/types";
import { PatientForm } from "../features/patients/PatientForm";
import { PatientProfile } from "../features/patients/PatientProfile";
import { useToast } from "../components/ui/Toast";

export function Patients() {
  const { state, dispatch } = useAppStore();
  const { push } = useToast();

  const [q, setQ] = React.useState("");
  const dq = useDebounce(q, 250);

  const [page, setPage] = React.useState(1);
  const pageSize = 6;

  const [openForm, setOpenForm] = React.useState(false);
  const [editing, setEditing] = React.useState<Patient | null>(null);

  const [openProfile, setOpenProfile] = React.useState(false);
  const [profileId, setProfileId] = React.useState<string>("");

  const filtered = state.patients.filter((p) => {
    const s = `${p.name} ${p.phone} ${p.id}`.toLowerCase();
    return s.includes(dq.toLowerCase());
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  React.useEffect(() => setPage(1), [dq]);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xl font-semibold">Patients</div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Search, add, edit patient & view profile
          </div>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
        >
          Add Patient
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div className="w-full md:max-w-sm">
            <Input
              label="Search"
              placeholder="name / phone / id..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Total: <span className="font-semibold">{filtered.length}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <Table>
            <THead>
              <TH>ID</TH>
              <TH>Name</TH>
              <TH>Phone</TH>
              <TH>Age</TH>
              <TH>Actions</TH>
            </THead>
            <TBody>
              {rows.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-950"
                >
                  <TD>{p.id}</TD>
                  <TD><div className="font-medium">{p.name}</div></TD>
                  <TD>{p.phone}</TD>
                  <TD>{p.age}</TD>
                  <TD>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setProfileId(p.id);
                          setOpenProfile(true);
                        }}
                      >
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setEditing(p);
                          setOpenForm(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => {
                          dispatch({
                            type: "DELETE_PATIENT",
                            payload: { id: p.id },
                          });
                          push({
                            tone: "success",
                            message: "Patient deleted ✅",
                          });
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </TD>
                </tr>
              ))}
            </TBody>
          </Table>

          <Pagination
            page={safePage}
            totalPages={totalPages}
            onPrev={() => setPage((p) => Math.max(1, p - 1))}
            onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
          />
        </CardContent>
      </Card>

      <Dialog
        open={openForm}
        title={editing ? "Edit Patient" : "Add Patient"}
        onClose={() => setOpenForm(false)}
      >
        <PatientForm
          initial={editing}
          onCancel={() => setOpenForm(false)}
          onSubmit={(p) => {
            dispatch({ type: "UPSERT_PATIENT", payload: p });
            setOpenForm(false);
            push({
              tone: "success",
              message: editing ? "Patient updated ✅" : "Patient added ✅",
            });
          }}
        />
      </Dialog>

      <Dialog
        open={openProfile}
        title="Patient Profile"
        onClose={() => setOpenProfile(false)}
      >
        <PatientProfile patientId={profileId} />
      </Dialog>
    </div>
  );
}
