import { useRouter } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface Props {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}

export default function Pagination({ page, totalPages, buildHref }: Props) {
  const router = useRouter();

  if (totalPages <= 1) return null;

  function go(e: React.MouseEvent<HTMLAnchorElement>, p: number) {
    e.preventDefault();
    const href = buildHref(p);
    const url = new URL(href, window.location.origin);
    const search: Record<string, string> = {};
    url.searchParams.forEach((v, k) => { search[k] = v; });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    router.navigate({ to: url.pathname, search } as any);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {page > 1 && (
        <a
          href={buildHref(page - 1)}
          onClick={(e) => go(e, page - 1)}
          className="px-4 py-2 text-sm font-semibold bg-white border border-gray-200 rounded hover:border-nys-blue hover:text-nys-blue transition-colors"
        >
          &larr; Prev
        </a>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1)
        .filter((p) => Math.abs(p - page) <= 2)
        .map((p) => (
          <a
            key={p}
            href={buildHref(p)}
            onClick={(e) => go(e, p)}
            className={cn(
              "px-4 py-2 text-sm font-semibold rounded transition-colors",
              p === page
                ? "bg-nys-blue text-white"
                : "bg-white border border-gray-200 hover:border-nys-blue hover:text-nys-blue",
            )}
          >
            {p}
          </a>
        ))}

      {page < totalPages && (
        <a
          href={buildHref(page + 1)}
          onClick={(e) => go(e, page + 1)}
          className="px-4 py-2 text-sm font-semibold bg-white border border-gray-200 rounded hover:border-nys-blue hover:text-nys-blue transition-colors"
        >
          Next &rarr;
        </a>
      )}
    </div>
  );
}
