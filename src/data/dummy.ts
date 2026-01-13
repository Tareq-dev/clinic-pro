import { Appointment, Invoice, InventoryItem, Patient } from "../store/types";

export const dummyPatients: Patient[] = [
  {
    id: "P-1001",
    name: "Afsana Rahman",
    phone: "01711-111111",
    age: 28,
    gender: "Female",
    address: "Mirpur, Dhaka",
    createdAt: "2026-01-10",
    notes: "Allergy: Penicillin",
  },
  {
    id: "P-1002",
    name: "Shakil Ahmed",
    phone: "01822-222222",
    age: 35,
    gender: "Male",
    address: "Dhanmondi, Dhaka",
    createdAt: "2026-01-09",
  },
  {
    id: "P-1003",
    name: "Nusrat Jahan",
    phone: "01933-333333",
    age: 41,
    gender: "Female",
    address: "Uttara, Dhaka",
    createdAt: "2026-01-08",
  },
];

export const dummyAppointments: Appointment[] = [
  {
    id: "A-2001",
    patientId: "P-1001",
    patientName: "Afsana Rahman",
    doctor: "Dr. Hasan",
    chamber: "Chamber - Mirpur",
    date: "2026-01-13",
    time: "11:30",
    status: "Scheduled",
    reason: "Fever & cough",
  },
  {
    id: "A-2002",
    patientId: "P-1002",
    patientName: "Shakil Ahmed",
    doctor: "Dr. Hasan",
    chamber: "Chamber - Dhanmondi",
    date: "2026-01-13",
    time: "15:00",
    status: "Completed",
    reason: "Follow-up",
  },
  {
    id: "A-2003",
    patientId: "P-1003",
    patientName: "Nusrat Jahan",
    doctor: "Dr. Nabila",
    chamber: "Chamber - Uttara",
    date: "2026-01-14",
    time: "10:00",
    status: "Scheduled",
    reason: "BP check",
  },
];

export const dummyInvoices: Invoice[] = [
  {
    id: "INV-3001",
    patientId: "P-1002",
    patientName: "Shakil Ahmed",
    date: "2026-01-12",
    amount: 1200,
    status: "Paid",
    items: [
      { title: "Consultation", price: 800 },
      { title: "Test: CBC", price: 400 },
    ],
  },
  {
    id: "INV-3002",
    patientId: "P-1001",
    patientName: "Afsana Rahman",
    date: "2026-01-13",
    amount: 800,
    status: "Due",
    items: [{ title: "Consultation", price: 800 }],
  },
];

export const dummyInventory: InventoryItem[] = [
  {
    id: "IT-4001",
    name: "Syringe 5ml",
    sku: "SYR-5ML",
    stock: 120,
    unit: "pcs",
    minStock: 50,
    updatedAt: "2026-01-12",
  },
  {
    id: "IT-4002",
    name: "Gloves (M)",
    sku: "GLV-M",
    stock: 35,
    unit: "pair",
    minStock: 40,
    updatedAt: "2026-01-12",
  },
  {
    id: "IT-4003",
    name: "Bandage رول",
    sku: "BND-R",
    stock: 70,
    unit: "roll",
    minStock: 20,
    updatedAt: "2026-01-11",
  },
];
