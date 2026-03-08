import { Link } from "@tanstack/react-router";

const COVERAGE = [
  { label: "Basketball", href: "/sports/basketball" },
  { label: "Football", href: "/sports/football" },
  { label: "Baseball", href: "/sports/baseball" },
  { label: "Soccer", href: "/sports/soccer" },
  { label: "Lacrosse", href: "/sports/lacrosse" },
  { label: "Volleyball", href: "/sports/volleyball" },
];

const EXPLORE = [
  { label: "Live Streams", href: "/live" },
  { label: "Video Shorts", href: "/shorts" },
  { label: "Recruiting Hub", href: "/recruiting" },
  { label: "Submit Profile", href: "/recruiting/submit" },
  { label: "Community", href: "/community" },
];

const REGIONS = [
  { label: "New York City", href: "/regions/nyc" },
  { label: "Long Island", href: "/regions/long-island" },
  { label: "Westchester", href: "/regions/westchester-hudson-valley" },
  { label: "Capital District", href: "/regions/capital-district" },
  { label: "Upstate NY", href: "/regions/upstate" },
  { label: "Western NY", href: "/regions/western-ny" },
];

export default function Footer() {
  return (
    <footer className="bg-nys-dark text-white">
      <div className="max-w-site mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex flex-col mb-4 leading-none">
            <span className="text-[10px] font-display font-semibold text-nys-red uppercase tracking-widest">
              New York
            </span>
            <span className="text-2xl font-display font-extrabold text-white uppercase tracking-tight">
              SportScene
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            New York&apos;s home for high school sports. Live streaming, recruiting profiles, scores,
            and community coverage statewide.
          </p>
        </div>

        {/* Coverage */}
        <div>
          <h3 className="text-xs font-display font-bold uppercase tracking-widest text-gray-400 mb-4">
            Sports Coverage
          </h3>
          <ul className="space-y-2">
            {COVERAGE.map((l) => (
              <li key={l.href}>
                <Link to={l.href as "/"} className="text-sm text-gray-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-xs font-display font-bold uppercase tracking-widest text-gray-400 mb-4">
            Explore
          </h3>
          <ul className="space-y-2">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <Link to={l.href as "/"} className="text-sm text-gray-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Regions */}
        <div>
          <h3 className="text-xs font-display font-bold uppercase tracking-widest text-gray-400 mb-4">
            Regions
          </h3>
          <ul className="space-y-2">
            {REGIONS.map((l) => (
              <li key={l.href}>
                <Link to={l.href as "/"} className="text-sm text-gray-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-nys-dark-border">
        <div className="max-w-site mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>&copy; {new Date().getFullYear()} NYSportScene. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to={"/about" as "/"} className="hover:text-gray-300 transition-colors">About</Link>
            <Link to={"/contact" as "/"} className="hover:text-gray-300 transition-colors">Contact</Link>
            <Link to={"/privacy" as "/"} className="hover:text-gray-300 transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
