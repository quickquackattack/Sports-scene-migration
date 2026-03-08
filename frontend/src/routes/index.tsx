import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { liveStreamsQuery, upcomingStreamsQuery, vodStreamsQuery, postsQuery } from "@/lib/queryOptions";
import LiveBanner from "@/components/streams/LiveBanner";
import StreamCard from "@/components/streams/StreamCard";
import NewsCard from "@/components/news/NewsCard";
import UpcomingSchedule from "@/components/streams/UpcomingSchedule";

export const Route = createFileRoute("/")({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(liveStreamsQuery(3)),
      queryClient.ensureQueryData(upcomingStreamsQuery(5)),
      queryClient.ensureQueryData(vodStreamsQuery(3)),
      queryClient.ensureQueryData(postsQuery({ per_page: 5 })),
    ]),
  component: HomePage,
});

function HomePage() {
  const { data: liveStreams }   = useSuspenseQuery(liveStreamsQuery(3));
  const { data: upcomingStreams } = useSuspenseQuery(upcomingStreamsQuery(5));
  const { data: vodStreams }    = useSuspenseQuery(vodStreamsQuery(3));
  const { data: postsData }    = useSuspenseQuery(postsQuery({ per_page: 5 }));

  const posts = postsData.items;
  const featurePost = posts[0] ?? null;
  const listPosts = posts.slice(1);

  return (
    <>
      <LiveBanner streams={liveStreams} />

      {/* ── Latest News ── */}
      <section className="max-w-site mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-xl font-display font-bold uppercase text-nys-dark tracking-wide">
            Latest News
          </h2>
          <div className="flex-1 h-px bg-nys-red/30" />
          <Link to={"/news" as "/"} className="text-xs font-semibold text-nys-blue hover:underline">
            All News &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {featurePost ? (
              <NewsCard post={featurePost} variant="feature" />
            ) : (
              <div className="rounded-lg bg-gray-100 min-h-[280px] flex items-center justify-center text-gray-400">
                No articles yet
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {listPosts.map((post) => (
              <NewsCard key={post.id} post={post} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Live & Upcoming ── */}
      <section className="bg-nys-dark py-8 mt-4">
        <div className="max-w-site mx-auto px-4">
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-xl font-display font-bold uppercase text-white tracking-wide">
              Live & Upcoming Streams
            </h2>
            <div className="flex-1 h-px bg-white/20" />
            <Link to="/live" className="text-xs font-semibold text-nys-red hover:underline">
              Full Schedule &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...liveStreams, ...vodStreams].slice(0, 4).map((s) => (
                <StreamCard key={s.id} stream={s} />
              ))}
              {liveStreams.length === 0 && vodStreams.length === 0 && (
                <div className="col-span-2 py-12 text-center text-gray-500">
                  No streams available right now.
                </div>
              )}
            </div>

            <div className="bg-nys-dark-card rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-nys-dark-border">
                <h3 className="text-sm font-display font-bold uppercase text-white tracking-wide">
                  Coming Up
                </h3>
              </div>
              <UpcomingSchedule streams={upcomingStreams} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Recruiting CTA ── */}
      <section className="max-w-site mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-xl font-display font-bold uppercase text-nys-dark tracking-wide">
            Recruiting Hub
          </h2>
          <div className="flex-1 h-px bg-nys-red/30" />
          <Link to="/recruiting" className="text-xs font-semibold text-nys-blue hover:underline">
            All Profiles &rarr;
          </Link>
        </div>
        <div className="rounded-xl bg-gradient-to-r from-nys-blue to-nys-blue-light p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-display font-bold uppercase">Find NY&apos;s Next Stars</h3>
            <p className="text-sm text-blue-200 mt-1">
              Browse recruiting profiles from student-athletes across every region of New York State.
            </p>
          </div>
          <Link
            to="/recruiting"
            className="shrink-0 px-5 py-2.5 bg-white text-nys-blue font-display font-bold text-sm rounded-pill hover:bg-blue-50 transition-colors"
          >
            Browse Profiles
          </Link>
        </div>
      </section>
    </>
  );
}
