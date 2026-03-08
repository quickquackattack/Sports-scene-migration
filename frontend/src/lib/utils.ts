import type { StreamStatus } from "./types";

export function formatDate(iso: string | null, opts?: Intl.DateTimeFormatOptions): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...opts,
  });
}

export function formatTime(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDateLabel(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (d.toDateString() === now.toDateString()) return "Today";
  if (d.toDateString() === tomorrow.toDateString()) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export function getStatusLabel(status: StreamStatus): string {
  return { scheduled: "UPCOMING", live: "LIVE", ended: "REPLAY" }[status];
}

export function getStatusColor(status: StreamStatus): string {
  return {
    live: "bg-nys-red text-white",
    scheduled: "bg-nys-blue text-white",
    ended: "bg-gray-600 text-white",
  }[status];
}

export function isHlsStream(url: string | null): boolean {
  if (!url) return false;
  return (
    url.endsWith(".m3u8") ||
    url.includes("live-video.net") ||
    url.includes("cloudfront.net") ||
    url.includes("mediapackage")
  );
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .trim();
}

export function offersList(offers: string | null): string[] {
  if (!offers) return [];
  return offers.split(",").map((o) => o.trim()).filter(Boolean);
}

export function buildFilterURL(
  base: string,
  params: Record<string, string | number | undefined>,
): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") q.set(k, String(v));
  }
  return q.size ? `${base}?${q}` : base;
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
