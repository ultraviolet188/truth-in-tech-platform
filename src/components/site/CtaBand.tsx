import { ArrowRight, Check } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT_EMAIL, SURVEY_URL } from "@/content/site";

/** A frosted 3D key, the way Cluely floats its command and return keys beside the CTA. */
function Key({ children, className, glow }: { children: React.ReactNode; className: string; glow?: boolean }) {
  return (
    <div className={"absolute " + className} aria-hidden="true">
      <div
        className="relative flex h-full w-full items-center justify-center rounded-[28%]"
        style={{
          background: glow
            ? "linear-gradient(160deg, #f4f7ff 0%, #dfe7fb 55%, #cbd6f3 100%)"
            : "linear-gradient(160deg, #ffffff 0%, #eef1f8 55%, #dde3f1 100%)",
          boxShadow: glow
            ? "0 30px 50px -10px rgba(70,110,230,0.35), 0 0 40px rgba(120,160,255,0.35), inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -10px 18px rgba(150,170,220,0.35)"
            : "0 30px 50px -14px rgba(90,110,170,0.35), inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -10px 18px rgba(160,175,215,0.35)",
        }}
      >
        <div className="absolute inset-[9%] rounded-[24%] bg-[linear-gradient(180deg,rgba(255,255,255,0.75),rgba(255,255,255,0.25))] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9)]" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

export function CtaBand({
  title = "AI is already deciding things about your community.",
  sub = "Help decide how it is governed.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="relative z-10 overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[376px] md:h-[520px] lg:h-[600px]" style={{ background: "var(--cta-wash)" }} />
      <div className="container-x relative">
        <Reveal className="relative max-w-[640px]">
          <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-1.12px] text-ink sm:text-[28px]">
            {title}
            <br />
            <span className="bg-[linear-gradient(90deg,#5b6b95,#a2acc9)] bg-clip-text text-transparent dark:bg-[linear-gradient(90deg,#9fb0dc,#5d6a8c)]">{sub}</span>
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Getting%20involved%20with%20TruthInTech`} className="btn btn-primary">
              Get involved <ArrowRight className="h-4 w-4" />
            </a>
            <a href={SURVEY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Take the global survey
            </a>
          </div>
        </Reveal>

        <div className="pointer-events-none absolute right-8 top-1/2 hidden h-[300px] w-[420px] -translate-y-1/2 lg:block xl:right-16 dark:opacity-80">
          <Key className="right-6 top-0 h-[130px] w-[130px] rotate-[-14deg]">
            <span className="brand-mark h-[58px] w-[48px] text-[#9aa6c4]" />
          </Key>
          <Key glow className="left-10 top-[130px] h-[118px] w-[118px] rotate-[12deg]">
            <Check className="h-12 w-12 text-[#9aa6c4]" strokeWidth={2.4} />
          </Key>
        </div>
      </div>
    </section>
  );
}
