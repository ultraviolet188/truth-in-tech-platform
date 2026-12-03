import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/** Monochrome wordmark, like Cluely's: the shield mark plus "TruthInTech" in Geist. */
export function Brand({ className, tone = "ink" }: { className?: string; tone?: "ink" | "white" }) {
  return (
    <Link
      to="/"
      aria-label="TruthInTech home"
      className={cn("inline-flex min-h-11 items-center gap-[7px] rounded-md", tone === "white" ? "text-white" : "text-ink", className)}
    >
      <span className="brand-mark h-[22px] w-[18px]" aria-hidden="true" />
      <span className="text-[19px] font-medium tracking-[-0.6px]">TruthInTech</span>
    </Link>
  );
}
