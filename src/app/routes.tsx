import { Dashboard } from "../pages/Dashboard";
import { Patients } from "../pages/Patients";
import { Appointments } from "../pages/Appointments";
import { Doctors } from "../pages/Doctors";
import { Billing } from "../pages/Billing";
import { Inventory } from "../pages/Inventory";
import { Reports } from "../pages/Reports";
import { Settings } from "../pages/Settings";
import { Login } from "../pages/Login";
import { NotFound } from "../pages/NotFound";

export const routes = {
  dashboard: <Dashboard />,
  patients: <Patients />,
  appointments: <Appointments />,
  doctors: <Doctors />,
  billing: <Billing />,
  inventory: <Inventory />,
  reports: <Reports />,
  settings: <Settings />,
  login: <Login />,
  notFound: <NotFound />,
};
