import React, { createContext, useContext, useMemo, useReducer } from "react";
import { dummyAppointments, dummyInventory, dummyInvoices, dummyPatients } from "../data/dummy";
import { Action, AppState } from "./types";
import { useLocalStorage } from "../hooks/useLocalStorage";

const initial: AppState = {
  auth: { isLoggedIn: false, user: null },
  settings: {
    clinicName: "Ami Clinics",
    address: "Dhaka, Bangladesh",
    phone: "01XXXXXXXXX",
    theme: "light",
    workingHours: { start: "09:00", end: "21:00" },
  },
  patients: dummyPatients,
  appointments: dummyAppointments,
  invoices: dummyInvoices,
  inventory: dummyInventory,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, auth: { isLoggedIn: true, user: action.payload } };
    case "LOGOUT":
      return { ...state, auth: { isLoggedIn: false, user: null } };

    case "SET_THEME":
      return { ...state, settings: { ...state.settings, theme: action.payload } };

    case "UPDATE_SETTINGS":
      return { ...state, settings: { ...state.settings, ...action.payload } };

    case "UPSERT_PATIENT": {
      const exists = state.patients.some((p) => p.id === action.payload.id);
      return {
        ...state,
        patients: exists
          ? state.patients.map((p) => (p.id === action.payload.id ? action.payload : p))
          : [action.payload, ...state.patients],
      };
    }
    case "DELETE_PATIENT":
      return { ...state, patients: state.patients.filter((p) => p.id !== action.payload.id) };

    case "UPSERT_APPOINTMENT": {
      const exists = state.appointments.some((a) => a.id === action.payload.id);
      return {
        ...state,
        appointments: exists
          ? state.appointments.map((a) => (a.id === action.payload.id ? action.payload : a))
          : [action.payload, ...state.appointments],
      };
    }
    case "DELETE_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments.filter((a) => a.id !== action.payload.id),
      };

    case "UPSERT_INVOICE": {
      const exists = state.invoices.some((i) => i.id === action.payload.id);
      return {
        ...state,
        invoices: exists
          ? state.invoices.map((i) => (i.id === action.payload.id ? action.payload : i))
          : [action.payload, ...state.invoices],
      };
    }

    case "UPSERT_INVENTORY": {
      const exists = state.inventory.some((i) => i.id === action.payload.id);
      return {
        ...state,
        inventory: exists
          ? state.inventory.map((it) => (it.id === action.payload.id ? action.payload : it))
          : [action.payload, ...state.inventory],
      };
    }

    default:
      return state;
  }
}

type StoreCtx = { state: AppState; dispatch: React.Dispatch<Action> };

const Ctx = createContext<StoreCtx | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [persisted, setPersisted] = useLocalStorage<AppState>("ami_clinic_state_v1", initial);
  const [state, dispatch] = useReducer(reducer, persisted);

  // persist each state update
  React.useEffect(() => {
    setPersisted(state);
  }, [state, setPersisted]);

  // theme apply to html
  React.useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [state.settings.theme]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppStore must be used within AppStoreProvider");
  return v;
}
