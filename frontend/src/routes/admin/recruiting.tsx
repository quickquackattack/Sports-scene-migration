import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { pendingRecruitsQuery } from "@/lib/queryOptions";
import * as api from "@/lib/api";
import type { Recruit } from "@/lib/types";
import { offersList } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/admin/recruiting")({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(pendingRecruitsQuery),
  head: () => ({
    meta: [{ title: "Recruiting Queue | Admin" }],
  }),
  component: AdminRecruitingPage,
});

function RecruitModal({
  recruit,
  onClose,
  onApprove,
  onReject,
  isPending,
}: {
  recruit: Recruit;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
  isPending: boolean;
}) {
  const offers = offersList(recruit.offers);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-nys-dark-card border border-nys-dark-border rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-5 border-b border-nys-dark-border flex items-center justify-between">
          <h2 className="font-display font-bold text-white text-lg">
            {recruit.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-sm">
          {/* Photo */}
          {recruit.photo_url && (
            <div className="relative aspect-[3/2] rounded-lg overflow-hidden">
              <img
                src={recruit.photo_url}
                alt={recruit.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          )}

          {/* Info grid */}
          <dl className="grid grid-cols-2 gap-2">
            {[
              ["Position", recruit.position],
              ["School", recruit.school],
              ["Height", recruit.height],
              ["Weight", recruit.weight],
            ]
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div
                  key={label}
                  className="bg-nys-dark-mid rounded p-2.5"
                >
                  <dt className="text-gray-500 text-xs mb-0.5">{label}</dt>
                  <dd className="text-white font-semibold">{value}</dd>
                </div>
              ))}
          </dl>

          {/* Bio */}
          {recruit.bio && (
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                Bio
              </p>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {recruit.bio}
              </p>
            </div>
          )}

          {/* Offers */}
          {offers.length > 0 && (
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">
                Offers ({offers.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {offers.map((o) => (
                  <span
                    key={o}
                    className="px-2 py-0.5 bg-nys-dark-mid border border-nys-dark-border rounded text-xs text-white"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Highlight */}
          {recruit.highlight_url && (
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">
                Highlight
              </p>
              <a
                href={recruit.highlight_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-nys-blue-light text-xs hover:underline break-all"
              >
                {recruit.highlight_url}
              </a>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-5 border-t border-nys-dark-border flex gap-3">
          <button
            onClick={onApprove}
            disabled={isPending}
            className="flex-1 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ✓ Approve
          </button>
          <button
            onClick={onReject}
            disabled={isPending}
            className="flex-1 py-2 bg-nys-red text-white font-bold rounded hover:bg-nys-red-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ✕ Reject
          </button>
          <button
            onClick={onClose}
            disabled={isPending}
            className="px-4 py-2 bg-nys-dark-mid border border-nys-dark-border text-gray-300 font-bold rounded hover:border-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminRecruitingPage() {
  const { data: recruits } = useSuspenseQuery(pendingRecruitsQuery);
  const qc = useQueryClient();
  const [selected, setSelected] = useState<Recruit | null>(null);

  const approve = useMutation({
    mutationFn: (id: number) => api.approveRecruit(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
      setSelected(null);
    },
  });

  const reject = useMutation({
    mutationFn: (id: number) => api.rejectRecruit(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin"] });
      setSelected(null);
    },
  });

  const isPending = approve.isPending || reject.isPending;

  return (
    <>
      {/* Modal */}
      {selected && (
        <RecruitModal
          recruit={selected}
          onClose={() => setSelected(null)}
          onApprove={() => approve.mutate(selected.id)}
          onReject={() => reject.mutate(selected.id)}
          isPending={isPending}
        />
      )}

      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-display font-bold text-white">
            Recruiting Queue
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            {recruits.length} pending submission{recruits.length !== 1 ? "s" : ""} awaiting review.
          </p>
        </div>

        {recruits.length === 0 ? (
          <div className="bg-nys-dark-card rounded-lg border border-nys-dark-border p-8 text-center text-gray-500 text-sm">
            🎉 No pending submissions — queue is clear!
          </div>
        ) : (
          <div className="bg-nys-dark-card rounded-lg border border-nys-dark-border overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-nys-dark-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Athlete
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400 hidden sm:table-cell">
                    School
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400 hidden sm:table-cell">
                    Position
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {recruits.map((recruit) => (
                  <tr
                    key={recruit.id}
                    className="border-b border-nys-dark-border hover:bg-nys-dark-mid/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {recruit.photo_url ? (
                          <img
                            src={recruit.photo_url}
                            alt={recruit.name}
                            className="w-8 h-8 rounded-full object-cover object-top flex-shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-nys-dark-mid flex items-center justify-center text-sm flex-shrink-0">
                            👤
                          </div>
                        )}
                        <span className="font-semibold text-white">
                          {recruit.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-300 hidden sm:table-cell">
                      {recruit.school ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-300 hidden sm:table-cell">
                      {recruit.position ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelected(recruit)}
                          className="px-3 py-1 bg-nys-blue text-white text-xs font-bold rounded hover:opacity-90 transition-opacity"
                        >
                          Review
                        </button>
                        <button
                          onClick={() => approve.mutate(recruit.id)}
                          disabled={isPending}
                          className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded hover:bg-green-700 transition-colors disabled:opacity-50"
                          title="Quick approve"
                        >
                          ✓
                        </button>
                        <button
                          onClick={() => reject.mutate(recruit.id)}
                          disabled={isPending}
                          className="px-3 py-1 bg-nys-red text-white text-xs font-bold rounded hover:bg-nys-red-dark transition-colors disabled:opacity-50"
                          title="Quick reject"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
