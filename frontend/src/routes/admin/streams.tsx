import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { liveStreamsQuery, upcomingStreamsQuery, vodStreamsQuery } from "@/lib/queryOptions";
import * as api from "@/lib/api";
import type { StreamEvent, StreamStatus } from "@/lib/types";
import { formatDate, formatTime, getStatusLabel, getStatusColor, cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/streams")({
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(liveStreamsQuery(20)),
      queryClient.ensureQueryData(upcomingStreamsQuery(20)),
      queryClient.ensureQueryData(vodStreamsQuery(20)),
    ]),
  head: () => ({
    meta: [{ title: "Manage Streams | Admin" }],
  }),
  component: AdminStreamsPage,
});

function StatusBadge({ status }: { status: StreamStatus }) {
  return (
    <span
      className={cn(
        "px-2 py-0.5 text-xs font-bold uppercase rounded",
        getStatusColor(status),
      )}
    >
      {getStatusLabel(status)}
    </span>
  );
}

function StreamRow({ stream }: { stream: StreamEvent }) {
  const qc = useQueryClient();

  const updateStatus = useMutation({
    mutationFn: (newStatus: StreamStatus) =>
      api.updateStreamStatus(stream.id, newStatus),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["streams"] });
    },
  });

  return (
    <tr className="border-b border-nys-dark-border hover:bg-nys-dark-card/50 transition-colors">
      <td className="px-4 py-3">
        <p className="font-semibold text-white text-sm">{stream.title}</p>
        {stream.start_time && (
          <p className="text-xs text-gray-400 mt-0.5">
            {formatDate(stream.start_time)} · {formatTime(stream.start_time)}
          </p>
        )}
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={stream.status} />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2 flex-wrap">
          {stream.status !== "live" && (
            <button
              onClick={() => updateStatus.mutate("live")}
              disabled={updateStatus.isPending}
              className="px-3 py-1 bg-nys-red text-white text-xs font-bold rounded hover:bg-nys-red-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🔴 Go Live
            </button>
          )}
          {stream.status === "live" && (
            <button
              onClick={() => updateStatus.mutate("ended")}
              disabled={updateStatus.isPending}
              className="px-3 py-1 bg-gray-600 text-white text-xs font-bold rounded hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ⏹ End Stream
            </button>
          )}
          {stream.status === "live" && (
            <button
              onClick={() => updateStatus.mutate("scheduled")}
              disabled={updateStatus.isPending}
              className="px-3 py-1 bg-nys-dark-card border border-nys-dark-border text-gray-300 text-xs font-bold rounded hover:border-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ↩ Reschedule
            </button>
          )}
          {updateStatus.isError && (
            <span className="text-xs text-red-400">Error updating status</span>
          )}
        </div>
      </td>
    </tr>
  );
}

function AdminStreamsPage() {
  const { data: live } = useSuspenseQuery(liveStreamsQuery(20));
  const { data: upcoming } = useSuspenseQuery(upcomingStreamsQuery(20));
  const { data: vod } = useSuspenseQuery(vodStreamsQuery(20));

  const allStreams = [
    ...live,
    ...upcoming.filter((s) => !live.some((l) => l.id === s.id)),
    ...vod.filter((s) => !live.some((l) => l.id === s.id)),
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-white">
          Stream Manager
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Control stream status — go live, end streams, or reschedule.
        </p>
      </div>

      {allStreams.length === 0 ? (
        <div className="bg-nys-dark-card rounded-lg border border-nys-dark-border p-8 text-center text-gray-500 text-sm">
          No streams found.
        </div>
      ) : (
        <div className="bg-nys-dark-card rounded-lg border border-nys-dark-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nys-dark-border">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Stream
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {allStreams.map((stream) => (
                <StreamRow key={stream.id} stream={stream} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
