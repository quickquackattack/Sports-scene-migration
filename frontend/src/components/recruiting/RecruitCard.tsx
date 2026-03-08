import { Link } from "@tanstack/react-router";
import type { Recruit } from "@/lib/types";
import SportBadge from "@/components/ui/SportBadge";
import { offersList } from "@/lib/utils";

interface Props {
  recruit: Recruit;
}

export default function RecruitCard({ recruit }: Props) {
  const offers = offersList(recruit.offers);

  return (
    <Link
      to="/recruiting/$id"
      params={{ id: String(recruit.id) }}
      className="group flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] bg-nys-dark-mid overflow-hidden">
        {recruit.photo_url ? (
          <img
            src={recruit.photo_url}
            alt={recruit.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl text-gray-600">
            🏈
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div>
          <h3 className="font-bold text-nys-dark group-hover:text-nys-blue transition-colors leading-tight">
            {recruit.name}
          </h3>
          {recruit.school && (
            <p className="text-xs text-gray-500 mt-0.5">{recruit.school}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {recruit.position && <SportBadge label={recruit.position} variant="sport" />}
          {recruit.height && <span className="text-[11px] text-gray-500">{recruit.height}</span>}
          {recruit.weight && <span className="text-[11px] text-gray-500">{recruit.weight}</span>}
        </div>

        {offers.length > 0 && (
          <div className="mt-auto pt-2 border-t border-gray-100">
            <p className="text-[10px] font-display font-semibold uppercase text-gray-400 mb-1">
              Offers
            </p>
            <p className="text-xs text-nys-blue font-medium line-clamp-2">
              {offers.slice(0, 3).join(", ")}
              {offers.length > 3 && ` +${offers.length - 3} more`}
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}
