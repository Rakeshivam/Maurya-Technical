import clsx from "clsx";
import type { BadgeTone } from "@/types/campus";

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  pulse?: boolean;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, { wrap: string; dot: string }> = {
  crimson: {
    wrap: "bg-red-100/90 border-red-200 text-red-900",
    dot: "bg-red-600",
  },
  indigo: {
    wrap: "bg-indigo-50 border-indigo-200 text-indigo-800",
    dot: "bg-indigo-600",
  },
  emerald: {
    wrap: "bg-emerald-100 border-emerald-200 text-emerald-900",
    dot: "bg-emerald-600",
  },
  gold: {
    wrap: "bg-amber-100 border-amber-200 text-amber-900",
    dot: "bg-amber-600",
  },
};

export function Badge({
  children,
  tone = "crimson",
  pulse = false,
  className,
}: BadgeProps) {
  const styles = TONE_MAP[tone];

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.07em]",
        styles.wrap,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          "h-1.5 w-1.5 rounded-full",
          styles.dot,
          pulse && "animate-pulse"
        )}
      />
      {children}
    </span>
  );
}
