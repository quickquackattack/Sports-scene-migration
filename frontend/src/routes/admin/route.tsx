import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "📊", exact: true },
  { href: "/admin/streams", label: "Streams", icon: "📡" },
  { href: "/admin/recruiting", label: "Recruiting", icon: "🏅" },
];

function AdminLayout() {
  const { location } = useRouterState();
  const currentPath = location.pathname;

  return (
    <div className="min-h-screen bg-nys-dark text-white flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-nys-dark-mid border-r border-nys-dark-border flex flex-col">
        {/* Logo area */}
        <div className="px-5 py-5 border-b border-nys-dark-border">
          <Link to="/" className="block">
            <span className="font-display font-bold text-nys-red text-lg tracking-wide">
              NYS
            </span>
            <span className="font-display font-bold text-white text-lg tracking-wide">
              Admin
            </span>
          </Link>
          <p className="text-nys-dark-border text-xs mt-0.5 font-body">
            Sports Scene
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = item.exact
              ? currentPath === item.href
              : currentPath.startsWith(item.href);

            return (
              <Link
                key={item.href}
                to={item.href as "/"}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-nys-dark-card text-white"
                    : "text-gray-400 hover:bg-nys-dark-card hover:text-white",
                )}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer link */}
        <div className="px-3 py-4 border-t border-nys-dark-border">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2 text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            ← View Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
