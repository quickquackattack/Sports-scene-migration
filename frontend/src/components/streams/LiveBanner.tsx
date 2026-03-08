import { Link } from "@tanstack/react-router";
import type { StreamEvent } from "@/lib/types";
import { formatTime } from "@/lib/utils";

interface Props {
  streams: StreamEvent[];
}

export default function LiveBanner({ streams }: Props) {
  if (streams.length === 0) return null;

  const primary = streams[0];

  return (
    <div className="bg-gradient-to-r from-nys-red-dark via-nys-red to-red-500 text-white">
      <div className="max-w-site mx-auto px-4 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-pill text-xs font-display font-bold uppercase">
            <span className="live-dot" />
            Live Now
          </span>
          <div>
            <p className="font-bold text-sm leading-tight">{primary.title}</p>
            {primary.start_time && (
              <p className="text-xs text-red-100">Started at {formatTime(primary.start_time)}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {streams.length > 1 && (
            <span className="text-xs text-red-200">
              +{streams.length - 1} more stream{streams.length > 2 ? "s" : ""}
            </span>
          )}
          <Link
            to="/live/$id"
            params={{ id: String(primary.id) }}
            className="px-4 py-1.5 bg-white text-nys-red text-sm font-display font-bold rounded-pill hover:bg-red-50 transition-colors"
          >
            Watch Live
          </Link>
        </div>
      </div>
    </div>
  );
}
