import type {
  Post,
  PostDetail,
  StreamEvent,
  Recruit,
  RecruitCreate,
  TaxonomyItem,
  PaginatedResponse,
  SubmissionCounts,
} from "./types";

// Vite env var (replaces Next.js process.env.NEXT_PUBLIC_*)
const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`);
  }
  return res.json() as Promise<T>;
}

// ── Posts ─────────────────────────────────────────────────
export function getPosts(params?: {
  page?: number;
  per_page?: number;
  category?: string;
  sport_id?: number;
  region_id?: number;
}): Promise<PaginatedResponse<Post>> {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.per_page) q.set("per_page", String(params.per_page));
  if (params?.category) q.set("category", params.category);
  if (params?.sport_id) q.set("sport_id", String(params.sport_id));
  if (params?.region_id) q.set("region_id", String(params.region_id));
  return apiFetch(`/posts${q.size ? `?${q}` : ""}`);
}

export function getPost(slug: string): Promise<PostDetail> {
  return apiFetch(`/posts/${slug}`);
}

// ── Streams ───────────────────────────────────────────────
export function getLiveStreams(limit = 6): Promise<StreamEvent[]> {
  return apiFetch(`/streams/live?limit=${limit}`);
}

export function getUpcomingStreams(limit = 8): Promise<StreamEvent[]> {
  return apiFetch(`/streams/upcoming?limit=${limit}`);
}

export function getVodStreams(limit = 6): Promise<StreamEvent[]> {
  return apiFetch(`/streams/vod?limit=${limit}`);
}

export function getStream(id: number): Promise<StreamEvent> {
  return apiFetch(`/streams/${id}`);
}

export function updateStreamStatus(id: number, status: string): Promise<StreamEvent> {
  return apiFetch(`/streams/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

// ── Recruits ──────────────────────────────────────────────
export function getRecruits(params?: {
  page?: number;
  per_page?: number;
  sport_id?: number;
  region_id?: number;
  graduating_class_id?: number;
}): Promise<PaginatedResponse<Recruit>> {
  const q = new URLSearchParams();
  if (params?.page) q.set("page", String(params.page));
  if (params?.per_page) q.set("per_page", String(params.per_page));
  if (params?.sport_id) q.set("sport_id", String(params.sport_id));
  if (params?.region_id) q.set("region_id", String(params.region_id));
  if (params?.graduating_class_id) q.set("graduating_class_id", String(params.graduating_class_id));
  return apiFetch(`/recruits${q.size ? `?${q}` : ""}`);
}

export function getRecruit(id: number): Promise<Recruit> {
  return apiFetch(`/recruits/${id}`);
}

export function createRecruit(data: RecruitCreate): Promise<Recruit> {
  return apiFetch("/recruits", { method: "POST", body: JSON.stringify(data) });
}

// ── Taxonomies ────────────────────────────────────────────
export function getSports(): Promise<TaxonomyItem[]> {
  return apiFetch("/taxonomies/sports");
}

export function getRegions(): Promise<TaxonomyItem[]> {
  return apiFetch("/taxonomies/regions");
}

export function getConferences(): Promise<TaxonomyItem[]> {
  return apiFetch("/taxonomies/conferences");
}

export function getGraduatingClasses(): Promise<TaxonomyItem[]> {
  return apiFetch("/taxonomies/graduating-classes");
}

// ── Admin ─────────────────────────────────────────────────
export function getSubmissionCounts(): Promise<SubmissionCounts> {
  return apiFetch("/admin/submissions/counts");
}

export function getPendingRecruits(params?: {
  sport_id?: number;
  region_id?: number;
}): Promise<Recruit[]> {
  const q = new URLSearchParams();
  if (params?.sport_id) q.set("sport_id", String(params.sport_id));
  if (params?.region_id) q.set("region_id", String(params.region_id));
  return apiFetch(`/admin/submissions/pending${q.size ? `?${q}` : ""}`);
}

export function approveRecruit(id: number, reason?: string): Promise<Recruit> {
  return apiFetch(`/admin/submissions/${id}/approve`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}

export function rejectRecruit(id: number, reason?: string): Promise<Recruit> {
  return apiFetch(`/admin/submissions/${id}/reject`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}
