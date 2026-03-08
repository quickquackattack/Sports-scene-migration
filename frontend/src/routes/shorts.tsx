import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { vodStreamsQuery } from "@/lib/queryOptions";
import StreamCard from "@/components/streams/StreamCard";
import EmptyState from "@/components/ui/EmptyState";

export const Route = createFileRoute("/shorts")({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(vodStreamsQuery(12)),
  head: () => ({
    meta: [{ title: "Shorts & Replays | NYSportsScene" }],
  }),
  component: ShortsPage,
});

function ShortsPage() {
  const { data: vods } = useSuspenseQuery(vodStreamsQuery(12));

  return (
    <div className="max-w-site mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-display font-bold text-nys-dark uppercase tracking-wide mb-1">
          Shorts & Replays
        </h1>
        <p className="text-gray-500 text-sm">
          Highlight clips and full-game replays from across New York.
        </p>
      </div>

      {/* YouTube Shorts placeholder */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 flex-1">
            YouTube Shorts
          </h2>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 text-center">
          <div className="text-4xl mb-3">▶️</div>
          <p className="font-display font-bold text-nys-dark text-lg mb-1">
            Coming Soon
          </p>
          <p className="text-sm text-gray-500">
            Subscribe to the NYSportsScene YouTube channel for highlight
            shorts, game recaps, and exclusive content.
          </p>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 px-5 py-2 bg-red-600 text-white text-sm font-bold rounded hover:bg-red-700 transition-colors"
          >
            Subscribe on YouTube
          </a>
        </div>
      </section>

      {/* VOD replays */}
      <section>
        <h2 className="text-base font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 mb-4">
          Full Game Replays
        </h2>

        {vods.length === 0 ? (
          <EmptyState
            icon="📹"
            title="No replays yet"
            message="Check back after games are streamed live."
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {vods.map((stream) => (
              <StreamCard key={stream.id} stream={stream} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
