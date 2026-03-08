import { Link } from "@tanstack/react-router";
import type { StreamEvent } from "@/lib/types";
import { formatDateLabel, formatTime } from "@/lib/utils";

interface Props {
  streams: StreamEvent[];
}

export default function UpcomingSchedule({ streams }: Props) {
  if (streams.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500 text-center">
        No upcoming streams scheduled.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100">
      {streams.map((s) => (
        <li key={s.id}>
          <Link
            to="/live/$id"
            params={{ id: String(s.id) }}
            className="flex flex-col gap-0.5 px-4 py-3 hover:bg-nys-surface transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-display font-bold uppercase text-nys-blue">
                {formatDateLabel(s.start_time)}
              </span>
              <span className="text-[11px] text-gray-500">{formatTime(s.start_time)}</span>
            </div>
            <p className="text-sm font-semibold text-nys-dark line-clamp-2 leading-tight">
              {s.title}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
