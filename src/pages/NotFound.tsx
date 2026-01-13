import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFound() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="text-lg font-semibold">Page not found</div>
      <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        This route does not exist.
      </div>
      <div className="mt-4">
        <Link to="/">
          <Button>Go Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
