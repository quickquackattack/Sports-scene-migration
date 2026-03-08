import { cn } from "@/lib/utils";

interface Props {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function LiveBadge({ size = "md", className }: Props) {
  const sizes = {
    sm: "px-2 py-0.5 text-[10px] gap-1",
    md: "px-3 py-1 text-xs gap-1.5",
    lg: "px-4 py-1.5 text-sm gap-2",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-bold uppercase rounded-pill bg-nys-red text-white",
        sizes[size],
        className,
      )}
    >
      <span className="live-dot" />
      LIVE
    </span>
  );
}
