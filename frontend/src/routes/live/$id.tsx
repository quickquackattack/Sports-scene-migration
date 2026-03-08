import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { streamQuery, vodStreamsQuery } from "@/lib/queryOptions";
import StreamCard from "@/components/streams/StreamCard";
import LiveBadge from "@/components/ui/LiveBadge";
import SportBadge from "@/components/ui/SportBadge";
import { getStatusLabel, getStatusColor, isHlsStream, formatDate, formatTime, cn } from "@/lib/utils";

export const Route = createFileRoute("/live/$id")({
  loader: ({ context: { queryClient }, params }) =>
    Promise.all([
      queryClient.ensureQueryData(streamQuery(Number(params.id))),
      queryClient.ensureQueryData(vodStreamsQuery(4)),
    ]),
  head: ({ loaderData }) => {
    const stream = loaderData?.[0];
    return {
      meta: [{ title: stream ? `${stream.title} | NYSportsScene` : "Stream | NYSportsScene" }],
    };
  },
  component: StreamPage,
});

function StreamPage() {
  const { id } = Route.useParams();
  const { data: stream } = useSuspenseQuery(streamQuery(Number(id)));
  const { data: related } = useSuspenseQuery(vodStreamsQuery(4));

  const isLive = stream.status === "live";
  const hasHls = isHlsStream(stream.stream_url);

  return (
    <div className="max-w-site mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        {/* Main player area */}
        <div>
          {/* Status bar */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {isLive ? (
              <LiveBadge />
            ) : (
              <span className={cn("px-3 py-1 text-xs font-display font-bold uppercase rounded-pill", getStatusColor(stream.status))}>
                {getStatusLabel(stream.status)}
              </span>
            )}
          </div>

          <h1 className="text-xl md:text-2xl font-display font-bold text-nys-dark mb-4 leading-tight">
            {stream.title}
          </h1>

          {/* Player */}
          <div className="relative aspect-video bg-nys-dark rounded-lg overflow-hidden mb-4">
            {isLive && hasHls && stream.stream_url ? (
              <video
                className="w-full h-full"
                controls
                autoPlay
                playsInline
                src={stream.stream_url}
              />
            ) : stream.status === "ended" && stream.vod_url ? (
              <video
                className="w-full h-full"
                controls
                playsInline
                src={stream.vod_url}
              />
            ) : stream.stream_url && !hasHls ? (
              <iframe
                src={stream.stream_url}
                className="w-full h-full"
                allowFullScreen
                allow="autoplay; encrypted-media"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white/60 gap-2">
                <span className="text-4xl">📺</span>
                <p className="text-sm">
                  {stream.status === "scheduled"
                    ? `Stream starts ${formatDate(stream.start_time)} at ${formatTime(stream.start_time)}`
                    : "Stream unavailable"}
                </p>
              </div>
            )}
          </div>

          {/* Game info */}
          {(stream.home_team || stream.away_team) && (
            <div className="mb-3 p-3 bg-white rounded-lg shadow-sm flex items-center gap-4 text-sm font-bold text-nys-dark">
              <span>{stream.away_team ?? "Away"}</span>
              <span className="px-2 py-0.5 bg-nys-surface rounded text-xs text-gray-500">@</span>
              <span>{stream.home_team ?? "Home"}</span>
            </div>
          )}

          {stream.description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{stream.description}</p>
          )}

          {/* Related VOD */}
          {related.filter((r) => r.id !== stream.id).length > 0 && (
            <div className="mt-6">
              <h2 className="text-base font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 mb-4">
                More Replays
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {related.filter((r) => r.id !== stream.id).slice(0, 4).map((s) => (
                  <StreamCard key={s.id} stream={s} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          {stream.start_time && (
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-xs font-display font-bold uppercase text-gray-400 mb-3 tracking-wide">
                Event Details
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Date</dt>
                  <dd className="font-semibold">{formatDate(stream.start_time)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Time</dt>
                  <dd className="font-semibold">{formatTime(stream.start_time)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Status</dt>
                  <dd>
                    <SportBadge
                      label={getStatusLabel(stream.status)}
                      variant={isLive ? "region" : "sport"}
                    />
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
