import { cn } from "@/lib/utils";

interface Props {
  label: string;
  variant?: "sport" | "region" | "class" | "conference";
  className?: string;
}

const VARIANT_STYLES = {
  sport: "bg-nys-blue/10 text-nys-blue border border-nys-blue/20",
  region: "bg-nys-red/10 text-nys-red border border-nys-red/20",
  class: "bg-gray-100 text-gray-600 border border-gray-200",
  conference: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

export default function SportBadge({ label, variant = "sport", className }: Props) {
  return (
    <span
      className={cn(
        "inline-block px-2.5 py-0.5 text-[11px] font-display font-semibold uppercase rounded-pill",
        VARIANT_STYLES[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
