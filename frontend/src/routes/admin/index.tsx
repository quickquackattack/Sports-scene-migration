import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { submissionCountsQuery, liveStreamsQuery } from "@/lib/queryOptions";

export const Route = createFileRoute("/admin/")({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(submissionCountsQuery),
      queryClient.ensureQueryData(liveStreamsQuery(10)),
    ]),
  head: () => ({
    meta: [{ title: "Admin | NYSportsScene" }],
  }),
  component: AdminDashboard,
});

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: string;
}) {
  return (
    <div className="bg-nys-dark-card rounded-lg p-5 border border-nys-dark-border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
        <span className="text-xl">{icon}</span>
      </div>
      <p className="text-3xl font-display font-bold text-white">{value}</p>
    </div>
  );
}

function AdminDashboard() {
  const { data: counts } = useSuspenseQuery(submissionCountsQuery);
  const { data: liveStreams } = useSuspenseQuery(liveStreamsQuery(10));

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-white">
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          NYSportsScene admin overview
        </p>
      </div>

      {/* Stats */}
      <section className="mb-10">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-4">
          Pending Submissions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total" value={counts.total} icon="📥" />
          <StatCard label="Posts" value={counts.posts} icon="📰" />
          <StatCard label="Recruits" value={counts.recruits} icon="🏅" />
          <StatCard label="Streams" value={counts.streams} icon="📡" />
        </div>
      </section>

      {/* Quick actions */}
      <section className="mb-10">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/streams"
            className="px-4 py-2 bg-nys-red text-white text-sm font-bold rounded hover:bg-nys-red-dark transition-colors"
          >
            📡 Manage Streams
          </Link>
          <Link
            to="/admin/recruiting"
            className="px-4 py-2 bg-nys-blue text-white text-sm font-bold rounded hover:opacity-90 transition-opacity"
          >
            🏅 Review Recruits
          </Link>
          <Link
            to="/"
            className="px-4 py-2 bg-nys-dark-card border border-nys-dark-border text-white text-sm font-bold rounded hover:border-gray-500 transition-colors"
          >
            🌐 View Site
          </Link>
        </div>
      </section>

      {/* Live now */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-4">
          Currently Live
        </h2>
        {liveStreams.length === 0 ? (
          <div className="bg-nys-dark-card rounded-lg border border-nys-dark-border p-6 text-center text-gray-500 text-sm">
            No streams are live right now.
          </div>
        ) : (
          <div className="space-y-2">
            {liveStreams.map((stream) => (
              <div
                key={stream.id}
                className="bg-nys-dark-card rounded-lg border border-nys-dark-border p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-white text-sm">
                    {stream.title}
                  </p>
                  {stream.start_time && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      Started {new Date(stream.start_time).toLocaleTimeString()}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-nys-red rounded text-xs font-bold text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-[nys-pulse_1.5s_ease-in-out_infinite]" />
                    LIVE
                  </span>
                  <Link
                    to="/live/$id"
                    params={{ id: String(stream.id) }}
                    className="text-xs text-nys-blue-light hover:underline"
                    target="_blank"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
