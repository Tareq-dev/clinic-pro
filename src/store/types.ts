export type Patient = {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  address: string;
  createdAt: string;
  notes?: string;
};

export type AppointmentStatus = "Scheduled" | "Completed" | "Cancelled";

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  chamber: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: AppointmentStatus;
  reason?: string;
};

export type InvoiceStatus = "Paid" | "Due";

export type Invoice = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  status: InvoiceStatus;
  items: { title: string; price: number }[];
};

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  unit: string;
  minStock: number;
  updatedAt: string;
};

export type AuthState = {
  isLoggedIn: boolean;
  user: { name: string; role: "Admin" | "Receptionist" | "Doctor" } | null;
};

export type SettingsState = {
  clinicName: string;
  address: string;
  phone: string;
  theme: "light" | "dark";
  workingHours: { start: string; end: string };
};

export type AppState = {
  auth: AuthState;
  settings: SettingsState;
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  inventory: InventoryItem[];
};

export type Action =
  | { type: "LOGIN"; payload: AuthState["user"] }
  | { type: "LOGOUT" }
  | { type: "SET_THEME"; payload: SettingsState["theme"] }
  | { type: "UPDATE_SETTINGS"; payload: Partial<SettingsState> }
  | { type: "UPSERT_PATIENT"; payload: Patient }
  | { type: "DELETE_PATIENT"; payload: { id: string } }
  | { type: "UPSERT_APPOINTMENT"; payload: Appointment }
  | { type: "DELETE_APPOINTMENT"; payload: { id: string } }
  | { type: "UPSERT_INVOICE"; payload: Invoice }
  | { type: "UPSERT_INVENTORY"; payload: InventoryItem };
