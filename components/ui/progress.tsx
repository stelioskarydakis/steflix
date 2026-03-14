"use client";

import { cn } from "@/lib/utils";

type ProgressProps = {
  value: number;
  className?: string;
  indicatorClassName?: string;
  "aria-label"?: string;
};

function Progress({
  value,
  className,
  indicatorClassName,
  "aria-label": ariaLabel,
}: ProgressProps) {
  const percent = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
      className={cn(
        "relative h-1 w-full overflow-hidden rounded-full bg-white/20",
        className,
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-(--color-red) transition-[width] duration-150 ease-out",
          indicatorClassName,
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export { Progress };
