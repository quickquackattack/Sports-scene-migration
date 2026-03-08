import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { liveStreamsQuery, upcomingStreamsQuery, vodStreamsQuery } from "@/lib/queryOptions";
import StreamCard from "@/components/streams/StreamCard";
import LiveBanner from "@/components/streams/LiveBanner";
import UpcomingSchedule from "@/components/streams/UpcomingSchedule";
import EmptyState from "@/components/ui/EmptyState";

export const Route = createFileRoute("/live/")({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(liveStreamsQuery(6)),
      queryClient.ensureQueryData(upcomingStreamsQuery(8)),
      queryClient.ensureQueryData(vodStreamsQuery(6)),
    ]),
  head: () => ({ meta: [{ title: "Live Streams | NYSportsScene" }] }),
  component: LivePage,
});

function LivePage() {
  const { data: live }     = useSuspenseQuery(liveStreamsQuery(6));
  const { data: upcoming } = useSuspenseQuery(upcomingStreamsQuery(8));
  const { data: vod }      = useSuspenseQuery(vodStreamsQuery(6));

  return (
    <>
      <LiveBanner streams={live} />

      <div className="max-w-site mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          {/* Main content */}
          <div className="space-y-10">
            {/* Live Now */}
            {live.length > 0 && (
              <section>
                <h2 className="text-xl font-display font-bold uppercase text-nys-dark tracking-wide border-b-2 border-nys-red pb-2 mb-4">
                  Live Now
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {live.map((s) => (
                    <StreamCard key={s.id} stream={s} />
                  ))}
                </div>
              </section>
            )}

            {/* Recent Replays */}
            <section>
              <h2 className="text-xl font-display font-bold uppercase text-nys-dark tracking-wide border-b-2 border-nys-blue pb-2 mb-4">
                Recent Replays
              </h2>
              {vod.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {vod.map((s) => (
                    <StreamCard key={s.id} stream={s} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No replays yet" message="Completed streams will appear here." />
              )}
            </section>
          </div>

          {/* Sidebar: Upcoming */}
          <aside>
            <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
              <div className="px-4 py-3 bg-nys-dark">
                <h3 className="text-sm font-display font-bold uppercase text-white tracking-wide">
                  Upcoming Schedule
                </h3>
              </div>
              <UpcomingSchedule streams={upcoming} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
