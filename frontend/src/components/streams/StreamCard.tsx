import { Link } from "@tanstack/react-router";
import type { StreamEvent } from "@/lib/types";
import { formatDate, formatTime, getStatusLabel, getStatusColor, cn } from "@/lib/utils";
import LiveBadge from "@/components/ui/LiveBadge";

interface Props {
  stream: StreamEvent;
}

export default function StreamCard({ stream }: Props) {
  const isLive = stream.status === "live";

  return (
    <Link
      to="/live/$id"
      params={{ id: String(stream.id) }}
      className="group flex flex-col bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-nys-dark-mid overflow-hidden">
        {stream.thumbnail_url ? (
          <img
            src={stream.thumbnail_url}
            alt={stream.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-4xl text-gray-600">
            📺
          </div>
        )}
        <div className="absolute top-2 left-2">
          {isLive ? (
            <LiveBadge size="sm" />
          ) : (
            <span
              className={cn(
                "inline-block px-2 py-0.5 text-[10px] font-display font-bold uppercase rounded-pill",
                getStatusColor(stream.status),
              )}
            >
              {getStatusLabel(stream.status)}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3 flex-1 flex flex-col gap-1">
        <h3 className="text-sm font-bold text-nys-dark line-clamp-2 group-hover:text-nys-blue transition-colors">
          {stream.title}
        </h3>
        {stream.start_time && (
          <p className="text-xs text-gray-500">
            {formatDate(stream.start_time)} &middot; {formatTime(stream.start_time)}
          </p>
        )}
        {(stream.home_team || stream.away_team) && (
          <p className="text-xs text-gray-600 font-medium mt-auto">
            {stream.away_team} @ {stream.home_team}
          </p>
        )}
      </div>
    </Link>
  );
}
