import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { recruitQuery } from "@/lib/queryOptions";
import { offersList } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/recruiting/$id")({
  loader: ({ context: { queryClient }, params }) =>
    queryClient.ensureQueryData(recruitQuery(Number(params.id))),
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} | NYSportsScene`
          : "Recruit | NYSportsScene",
      },
    ],
  }),
  component: RecruitPage,
});

function RecruitPage() {
  const { id } = Route.useParams();
  const { data: recruit } = useSuspenseQuery(recruitQuery(Number(id)));

  const offers = offersList(recruit.offers);

  return (
    <div className="max-w-site mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        to="/recruiting/"
        className="inline-flex items-center gap-1 text-sm text-nys-blue hover:underline mb-6"
      >
        ← Back to Recruiting
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* Left: Photo + quick stats */}
        <aside>
          {/* Photo */}
          <div className="relative aspect-[3/4] bg-nys-surface rounded-lg overflow-hidden mb-4 shadow-md">
            {recruit.photo_url ? (
              <img
                src={recruit.photo_url}
                alt={recruit.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-5xl text-gray-300">
                👤
              </div>
            )}
          </div>

          {/* Quick stats card */}
          <div className="bg-white rounded-lg shadow-sm p-4 space-y-3">
            <h3 className="text-xs font-display font-bold uppercase text-gray-400 tracking-wide">
              Player Info
            </h3>
            <dl className="space-y-2 text-sm">
              {recruit.position && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Position</dt>
                  <dd className="font-semibold text-nys-dark">
                    {recruit.position}
                  </dd>
                </div>
              )}
              {recruit.school && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">School</dt>
                  <dd className="font-semibold text-nys-dark text-right">
                    {recruit.school}
                  </dd>
                </div>
              )}
              {recruit.height && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Height</dt>
                  <dd className="font-semibold text-nys-dark">
                    {recruit.height}
                  </dd>
                </div>
              )}
              {recruit.weight && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Weight</dt>
                  <dd className="font-semibold text-nys-dark">
                    {recruit.weight}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>

        {/* Right: Main content */}
        <div>
          {/* Name + headline */}
          <h1 className="text-3xl md:text-4xl font-display font-bold text-nys-dark mb-1">
            {recruit.name}
          </h1>
          {recruit.position && recruit.school && (
            <p className="text-gray-500 text-base mb-6">
              {recruit.position} · {recruit.school}
            </p>
          )}

          {/* College offers */}
          {offers.length > 0 && (
            <section className="mb-8">
              <h2 className="text-sm font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 mb-4">
                College Offers ({offers.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {offers.map((offer) => (
                  <span
                    key={offer}
                    className="px-3 py-1 bg-nys-surface text-sm font-semibold text-nys-dark rounded-pill border border-gray-200"
                  >
                    {offer}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Bio */}
          {recruit.bio && (
            <section className="mb-8">
              <h2 className="text-sm font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 mb-4">
                About
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
                {recruit.bio}
              </p>
            </section>
          )}

          {/* Highlight video */}
          {recruit.highlight_url && (
            <section className="mb-8">
              <h2 className="text-sm font-display font-bold uppercase text-nys-dark tracking-wide border-b border-gray-200 pb-2 mb-4">
                Highlight Film
              </h2>
              <div className="relative aspect-video bg-nys-dark rounded-lg overflow-hidden">
                <iframe
                  src={recruit.highlight_url}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                  title={`${recruit.name} highlight film`}
                />
              </div>
            </section>
          )}

          {/* No content fallback */}
          {!recruit.bio && !recruit.highlight_url && offers.length === 0 && (
            <div className="text-gray-400 text-sm py-8 text-center">
              <p>Profile information coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
