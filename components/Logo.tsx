import Link from "next/link";
import { LandPlot } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Logo({
  href = "/",
  className,
  onDark = false,
}: {
  href?: string;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={`${site.name} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border transition-colors",
          onDark
            ? "border-white/20 bg-white/10 text-white"
            : "border-brand bg-brand text-white group-hover:bg-brand-dark",
        )}
      >
        <LandPlot className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-[17px] font-semibold tracking-tight",
            onDark ? "text-white" : "text-ink",
          )}
        >
          ALDUA
        </span>
        <span
          className={cn(
            "block text-[10px] font-semibold uppercase tracking-[0.24em]",
            onDark ? "text-white/65" : "text-ink-muted",
          )}
        >
          Properties
        </span>
      </span>
    </Link>
  );
}
