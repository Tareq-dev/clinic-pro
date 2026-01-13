import { Menu, Moon, Sun, LogOut } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppStore } from "../../store/appStore";

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { state, dispatch } = useAppStore();

  const isDark = state.settings.theme === "dark";
  const toggleTheme = () => dispatch({ type: "SET_THEME", payload: isDark ? "light" : "dark" });

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="container-app">
        <div className="flex h-14 items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              className="md:hidden rounded-xl p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              onClick={onOpenMenu}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-zinc-900 text-white grid place-items-center font-semibold dark:bg-white dark:text-zinc-900">
                A
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">{state.settings.clinicName}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {state.auth.user?.role ?? "User"}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={toggleTheme} className="gap-2">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => dispatch({ type: "LOGOUT" })}
              className="gap-2"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
