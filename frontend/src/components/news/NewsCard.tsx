import { Link } from "@tanstack/react-router";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface Props {
  post: Post;
  variant?: "feature" | "list" | "compact";
}

export default function NewsCard({ post, variant = "list" }: Props) {
  if (variant === "feature") {
    return (
      <Link
        to={`/news/${post.slug}` as "/"}
        className="group relative flex flex-col bg-nys-dark rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow min-h-[280px]"
      >
        {post.thumbnail_url && (
          <img
            src={post.thumbnail_url}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity"
          />
        )}
        <div className="relative mt-auto p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
          {post.category && (
            <span className="inline-block px-2 py-0.5 mb-2 text-[10px] font-display font-bold uppercase rounded-pill bg-nys-red text-white">
              {post.category}
            </span>
          )}
          <h2 className="text-lg font-bold text-white leading-tight line-clamp-3 group-hover:text-gray-200 transition-colors">
            {post.title}
          </h2>
          {post.published_at && (
            <p className="mt-1 text-xs text-gray-400">{formatDate(post.published_at)}</p>
          )}
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        to={`/news/${post.slug}` as "/"}
        className="group flex gap-3 items-start py-2.5 border-b border-gray-100 last:border-0 hover:bg-nys-surface px-2 -mx-2 rounded transition-colors"
      >
        {post.thumbnail_url && (
          <div className="relative w-16 h-12 flex-shrink-0 rounded overflow-hidden bg-gray-100">
            <img
              src={post.thumbnail_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-nys-dark leading-tight line-clamp-2 group-hover:text-nys-blue transition-colors">
            {post.title}
          </h3>
          <p className="text-[11px] text-gray-400 mt-0.5">{formatDate(post.published_at)}</p>
        </div>
      </Link>
    );
  }

  // list (default)
  return (
    <Link
      to={`/news/${post.slug}` as "/"}
      className="group flex gap-4 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      {post.thumbnail_url && (
        <div className="relative w-28 flex-shrink-0 bg-gray-100 overflow-hidden">
          <img
            src={post.thumbnail_url}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="flex flex-col justify-center gap-1 py-3 pr-3 flex-1 min-w-0">
        {post.category && (
          <span className="text-[10px] font-display font-bold uppercase text-nys-red">
            {post.category}
          </span>
        )}
        <h3 className="text-sm font-bold text-nys-dark leading-tight line-clamp-2 group-hover:text-nys-blue transition-colors">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-xs text-gray-500 line-clamp-2 hidden sm:block">{post.excerpt}</p>
        )}
        <p className="text-[11px] text-gray-400">{formatDate(post.published_at)}</p>
      </div>
    </Link>
  );
}
