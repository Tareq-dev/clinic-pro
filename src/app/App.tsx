import { Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useAppStore } from "../store/appStore";
import { routes } from "./routes";

export default function App() {
  const { state } = useAppStore();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          state.auth.isLoggedIn ? <Navigate to="/" replace /> : routes.login
        }
      />
      <Route
        path="/*"
        element={
          state.auth.isLoggedIn ? (
            <AppShell />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}
