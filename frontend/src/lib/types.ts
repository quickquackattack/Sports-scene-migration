// ── Taxonomy ──────────────────────────────────────────────
export interface TaxonomyItem {
  id: number;
  name: string;
  slug: string;
}

// ── Posts / Articles ─────────────────────────────────────
export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnail_url: string | null;
  category: string | null;
  author: string | null;
  sport_id: number | null;
  region_id: number | null;
  published_at: string | null;
}

export interface PostDetail extends Post {
  content: string | null;
}

// ── Stream Events ─────────────────────────────────────────
export type StreamStatus = "scheduled" | "live" | "ended";

export interface StreamEvent {
  id: number;
  title: string;
  slug: string;
  stream_url: string | null;
  status: StreamStatus;
  start_time: string | null;
  vod_url: string | null;
  thumbnail_url: string | null;
  description: string | null;
  home_team: string | null;
  away_team: string | null;
  sport_id: number | null;
  region_id: number | null;
  chat_room_arn: string | null;
  chat_endpoint: string | null;
}

// ── Recruits ──────────────────────────────────────────────
export type RecruitStatus = "pending" | "approved" | "rejected";

export interface Recruit {
  id: number;
  name: string;
  slug: string;
  school: string | null;
  position: string | null;
  height: string | null;
  weight: string | null;
  highlight_url: string | null;
  offers: string | null;
  photo_url: string | null;
  bio: string | null;
  status: RecruitStatus;
  sport_id: number | null;
  region_id: number | null;
  conference_id: number | null;
  graduating_class_id: number | null;
  created_at: string | null;
}

export interface RecruitCreate {
  name: string;
  school?: string;
  position?: string;
  height?: string;
  weight?: string;
  highlight_url?: string;
  contact_email?: string;
  bio?: string;
  sport_id?: number;
  region_id?: number;
  conference_id?: number;
  graduating_class_id?: number;
}

// ── Pagination ────────────────────────────────────────────
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// ── Admin ─────────────────────────────────────────────────
export interface SubmissionCounts {
  total: number;
  posts: number;
  recruits: number;
  streams: number;
}
