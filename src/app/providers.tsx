import React from "react";
import { AppStoreProvider } from "../store/appStore";
import { ToastProvider } from "../components/ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppStoreProvider>
      <ToastProvider>{children}</ToastProvider>
    </AppStoreProvider>
  );
}
