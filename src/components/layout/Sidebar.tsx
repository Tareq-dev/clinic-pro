import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  Receipt,
  Boxes,
  BarChart3,
  Settings,
} from "lucide-react";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/appointments", label: "Appointments", icon: Calendar },
  { to: "/doctors", label: "Doctors & Chamber", icon: Stethoscope },
  { to: "/billing", label: "Billing", icon: Receipt },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
      <div className="px-3 py-2">
        <div className="text-sm font-semibold">Navigation</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          Clinic Management
        </div>
      </div>

      <div className="mt-2 space-y-1">
        {nav.map((n) => {
          const Icon = n.icon;
          return (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                  "hover:bg-zinc-100 dark:hover:bg-zinc-800",
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "",
                ].join(" ")
              }
              end={n.to === "/"}
            >
              <Icon size={18} />
              {n.label}
            </NavLink>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
        <div className="font-semibold">Tip</div>
        <div className="mt-1">Search + Filters use করুন দ্রুত কাজের জন্য।</div>
      </div>
    </div>
  );
}
