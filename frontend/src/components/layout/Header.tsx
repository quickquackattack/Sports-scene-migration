import { Link } from "@tanstack/react-router";
import { useState } from "react";
import LiveBadge from "@/components/ui/LiveBadge";
import { useLiveStatus } from "@/hooks/useLiveStatus";

const NAV_ITEMS = [
  { label: "News", href: "/news" },
  {
    label: "HS Sports",
    href: "/sports",
    dropdown: [
      { label: "Basketball", href: "/sports/basketball" },
      { label: "Football", href: "/sports/football" },
      { label: "Baseball", href: "/sports/baseball" },
      { label: "Soccer", href: "/sports/soccer" },
      { label: "Lacrosse", href: "/sports/lacrosse" },
      { label: "Volleyball", href: "/sports/volleyball" },
      { label: "Track & Field", href: "/sports/track-field" },
      { label: "Swimming", href: "/sports/swimming" },
    ],
  },
  {
    label: "Regions",
    href: "/regions",
    dropdown: [
      { label: "NYC", href: "/regions/nyc" },
      { label: "Long Island", href: "/regions/long-island" },
      { label: "Westchester", href: "/regions/westchester-hudson-valley" },
      { label: "Capital District", href: "/regions/capital-district" },
      { label: "Upstate", href: "/regions/upstate" },
      { label: "Western NY", href: "/regions/western-ny" },
    ],
  },
  { label: "Shorts", href: "/shorts" },
  { label: "Recruiting", href: "/recruiting" },
  { label: "Community", href: "/community" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { isLive } = useLiveStatus();

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-nys-blue shadow-md">
      {/* Top bar: logo + search + live */}
      <div className="max-w-site mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-[11px] font-display font-semibold text-nys-red uppercase tracking-widest">
            New York
          </span>
          <span className="text-2xl font-display font-extrabold text-nys-blue uppercase tracking-tight">
            SportScene
          </span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md">
          <form action="/search" className="w-full flex">
            <input
              name="q"
              type="search"
              placeholder="Search scores, teams, players..."
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-pill bg-nys-surface focus:outline-none focus:border-nys-blue"
            />
          </form>
        </div>

        <div className="flex items-center gap-3">
          {isLive && (
            <Link
              to="/live"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-nys-red text-white text-xs font-display font-bold uppercase rounded-pill animate-glow-pulse"
            >
              <span className="live-dot" />
              Live Now
            </Link>
          )}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-nys-dark transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-nys-dark transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-nys-dark transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Red nav bar — desktop */}
      <nav className="relative hidden md:block bg-nys-red">
        <div className="max-w-site mx-auto px-4 flex items-stretch">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                to={item.href as "/"}
                className="inline-flex items-center gap-1 px-4 py-3 text-sm font-display font-semibold text-white uppercase tracking-wide hover:bg-nys-red-dark transition-colors"
              >
                {item.label}
                {item.dropdown && (
                  <svg className="w-3 h-3 opacity-70" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                )}
              </Link>
              {item.dropdown && (
                <div className="absolute top-full left-0 hidden group-hover:flex flex-col min-w-[180px] bg-nys-dark border border-nys-dark-border shadow-lg z-50">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href as "/"}
                      className="px-4 py-2.5 text-sm text-white hover:bg-nys-dark-mid transition-colors border-b border-nys-dark-border last:border-0"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/live"
            className="ml-auto flex items-center gap-2 px-4 py-3 text-sm font-display font-bold text-white uppercase bg-nys-dark hover:bg-nys-dark-mid transition-colors"
          >
            {isLive && <span className="live-dot" />}
            Live Streams
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-nys-dark border-b border-gray-100"
                onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
              >
                <span>{item.label}</span>
                {item.dropdown && (
                  <span className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}>▾</span>
                )}
              </button>
              {item.dropdown && openDropdown === item.label && (
                <div className="bg-nys-surface border-b border-gray-100">
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href as "/"}
                      className="block px-8 py-2.5 text-sm text-gray-700 hover:text-nys-blue border-b border-gray-100 last:border-0"
                      onClick={() => setMenuOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to="/live"
            className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-nys-red"
            onClick={() => setMenuOpen(false)}
          >
            {isLive && <span className="inline-block w-2 h-2 rounded-full bg-nys-red" />}
            Live Streams
          </Link>
        </nav>
      )}
    </header>
  );
}
