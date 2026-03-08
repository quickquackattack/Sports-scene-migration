import { queryOptions } from "@tanstack/react-query";
import * as api from "./api";

// ── Streams ───────────────────────────────────────────────
export const liveStreamsQuery = (limit = 6) =>
  queryOptions({
    queryKey: ["streams", "live", limit],
    queryFn: () => api.getLiveStreams(limit),
    staleTime: 30_000,
  });

export const upcomingStreamsQuery = (limit = 8) =>
  queryOptions({
    queryKey: ["streams", "upcoming", limit],
    queryFn: () => api.getUpcomingStreams(limit),
    staleTime: 60_000,
  });

export const vodStreamsQuery = (limit = 6) =>
  queryOptions({
    queryKey: ["streams", "vod", limit],
    queryFn: () => api.getVodStreams(limit),
    staleTime: 120_000,
  });

export const streamQuery = (id: number) =>
  queryOptions({
    queryKey: ["streams", id],
    queryFn: () => api.getStream(id),
    staleTime: 30_000,
  });

// ── Posts ─────────────────────────────────────────────────
export const postsQuery = (params?: Parameters<typeof api.getPosts>[0]) =>
  queryOptions({
    queryKey: ["posts", params],
    queryFn: () => api.getPosts(params),
    staleTime: 60_000,
  });

// ── Recruits ──────────────────────────────────────────────
export const recruitsQuery = (params?: Parameters<typeof api.getRecruits>[0]) =>
  queryOptions({
    queryKey: ["recruits", params],
    queryFn: () => api.getRecruits(params),
    staleTime: 120_000,
  });

export const recruitQuery = (id: number) =>
  queryOptions({
    queryKey: ["recruits", id],
    queryFn: () => api.getRecruit(id),
    staleTime: 300_000,
  });

// ── Taxonomies ────────────────────────────────────────────
export const sportsQuery = queryOptions({
  queryKey: ["taxonomies", "sports"],
  queryFn: api.getSports,
  staleTime: Infinity,
});

export const regionsQuery = queryOptions({
  queryKey: ["taxonomies", "regions"],
  queryFn: api.getRegions,
  staleTime: Infinity,
});

export const classesQuery = queryOptions({
  queryKey: ["taxonomies", "classes"],
  queryFn: api.getGraduatingClasses,
  staleTime: Infinity,
});

// ── Admin ─────────────────────────────────────────────────
export const submissionCountsQuery = queryOptions({
  queryKey: ["admin", "counts"],
  queryFn: api.getSubmissionCounts,
  staleTime: 30_000,
});

export const pendingRecruitsQuery = queryOptions({
  queryKey: ["admin", "pending"],
  queryFn: api.getPendingRecruits,
  staleTime: 30_000,
});
