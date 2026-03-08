import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  recruitsQuery,
  sportsQuery,
  regionsQuery,
  classesQuery,
} from "@/lib/queryOptions";
import RecruitCard from "@/components/recruiting/RecruitCard";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import { buildFilterURL } from "@/lib/utils";

interface RecruitSearch {
  page?: number;
  sport_id?: number;
  region_id?: number;
  graduating_class_id?: number;
}

export const Route = createFileRoute("/recruiting/")({
  validateSearch: (raw: Record<string, unknown>): RecruitSearch => ({
    page: raw.page ? Number(raw.page) : undefined,
    sport_id: raw.sport_id ? Number(raw.sport_id) : undefined,
    region_id: raw.region_id ? Number(raw.region_id) : undefined,
    graduating_class_id: raw.graduating_class_id
      ? Number(raw.graduating_class_id)
      : undefined,
  }),
  loader: ({ context: { queryClient }, search }) =>
    Promise.all([
      queryClient.ensureQueryData(recruitsQuery(search)),
      queryClient.ensureQueryData(sportsQuery),
      queryClient.ensureQueryData(regionsQuery),
      queryClient.ensureQueryData(classesQuery),
    ]),
  head: () => ({
    meta: [{ title: "Recruiting | NYSportsScene" }],
  }),
  component: RecruitingPage,
});

function RecruitingPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/recruiting/" });

  const { data: recruits } = useSuspenseQuery(recruitsQuery(search));
  const { data: sports } = useSuspenseQuery(sportsQuery);
  const { data: regions } = useSuspenseQuery(regionsQuery);
  const { data: classes } = useSuspenseQuery(classesQuery);

  const page = search.page ?? 1;
  const totalPages = recruits.total_pages ?? 1;

  function setFilter(key: keyof RecruitSearch, value: number | undefined) {
    navigate({
      search: (prev) => ({ ...prev, [key]: value, page: undefined }),
    });
  }

  function buildHref(p: number) {
    return buildFilterURL("/recruiting", {
      page: p > 1 ? p : undefined,
      sport_id: search.sport_id,
      region_id: search.region_id,
      graduating_class_id: search.graduating_class_id,
    });
  }

  return (
    <div className="max-w-site mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-nys-dark uppercase tracking-wide">
          Recruiting Profiles
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          New York high school athletes on the path to the next level.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex flex-wrap gap-3 items-end">
        {/* Sport filter */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Sport
          </label>
          <select
            className="text-sm border border-gray-200 rounded px-3 py-1.5 focus:outline-none focus:border-nys-blue"
            value={search.sport_id ?? ""}
            onChange={(e) =>
              setFilter(
                "sport_id",
                e.target.value ? Number(e.target.value) : undefined,
              )
            }
          >
            <option value="">All Sports</option>
            {sports.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Region filter */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Region
          </label>
          <select
            className="text-sm border border-gray-200 rounded px-3 py-1.5 focus:outline-none focus:border-nys-blue"
            value={search.region_id ?? ""}
            onChange={(e) =>
              setFilter(
                "region_id",
                e.target.value ? Number(e.target.value) : undefined,
              )
            }
          >
            <option value="">All Regions</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Class filter */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Class
          </label>
          <select
            className="text-sm border border-gray-200 rounded px-3 py-1.5 focus:outline-none focus:border-nys-blue"
            value={search.graduating_class_id ?? ""}
            onChange={(e) =>
              setFilter(
                "graduating_class_id",
                e.target.value ? Number(e.target.value) : undefined,
              )
            }
          >
            <option value="">All Classes</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Clear filters */}
        {(search.sport_id || search.region_id || search.graduating_class_id) && (
          <button
            className="text-xs text-nys-blue underline underline-offset-2 hover:text-nys-blue-light transition-colors ml-auto"
            onClick={() =>
              navigate({
                search: {},
              })
            }
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results count */}
      {recruits.total > 0 && (
        <p className="text-sm text-gray-500 mb-4">
          Showing{" "}
          <span className="font-semibold text-nys-dark">{recruits.items.length}</span>{" "}
          of <span className="font-semibold text-nys-dark">{recruits.total}</span>{" "}
          athletes
        </p>
      )}

      {/* Grid */}
      {recruits.items.length === 0 ? (
        <EmptyState
          icon="🏅"
          title="No recruits found"
          message="Try adjusting your filters to find athletes."
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recruits.items.map((recruit) => (
            <RecruitCard key={recruit.id} recruit={recruit} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination page={page} totalPages={totalPages} buildHref={buildHref} />
    </div>
  );
}
