import { Routes, Route } from "react-router-dom";
import { routes } from "../../app/routes";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileMenu } from "./MobileMenu";
import { NotFound } from "../../pages/NotFound";
import React from "react";

export function AppShell() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="min-h-full app-surface">
      <Topbar onOpenMenu={() => setMobileOpen(true)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="container-app">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 py-5">
          <aside className="hidden md:block">
            <Sidebar />
          </aside>

          <main className="min-w-0">
            <Routes>
              <Route path="/" element={routes.dashboard} />
              <Route path="/patients" element={routes.patients} />
              <Route path="/appointments" element={routes.appointments} />
              <Route path="/doctors" element={routes.doctors} />
              <Route path="/billing" element={routes.billing} />
              <Route path="/inventory" element={routes.inventory} />
              <Route path="/reports" element={routes.reports} />
              <Route path="/settings" element={routes.settings} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}
