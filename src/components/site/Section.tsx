import { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Interior page hero in Cluely's subpage pattern (pricing, careers):
 * a lavender wash band, a centered 60px Geist title, a muted subline.
 */
export function PageHero({ title, sub, children }: { title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgb(var(--lav)) 0%, rgb(var(--lav) / 0.6) 50%, hsl(var(--background)) 100%)" }}
      />
      <div className="container-x relative pb-14 pt-[120px] sm:pb-20 sm:pt-[150px]">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1 className="page-title">{title}</h1>
          {sub && <p className="subline mx-auto mt-5 max-w-[600px]">{sub}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/** A small rounded photo set inline in a headline, as Cluely does on its pricing title. */
export function InlinePhoto({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <span className={"relative mx-[0.12em] inline-block h-[0.78em] w-[1.3em] translate-y-[0.06em] overflow-hidden rounded-[0.2em] align-baseline shadow-[0_6px_16px_-6px_rgba(40,60,120,0.4)] ring-1 ring-black/5 " + (className ?? "")}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </span>
  );
}
