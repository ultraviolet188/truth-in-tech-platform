import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { WorldMap, activeLocations } from "@/components/site/WorldMap";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/content/site";
import founder from "@/assets/founder-headshot.png";
import veera from "@/assets/veera-gurusamy.jpg";

const LOCATION_NAMES: Record<string, string> = {
  us: "United States",
  in: "India",
  fr: "France",
  be: "Belgium",
  ke: "Kenya",
  zw: "Zimbabwe",
  jm: "Jamaica",
};

const leaders = [
  {
    img: veera,
    name: "Veera Gurusamy",
    role: "Legislative Director",
    focus: "Legislative affairs, congressional policy, and advocacy",
    bio: "Veera leads TruthInTech's policy formulation and legislative engagement. Bringing Capitol Hill and state legislative experience from the Alliance for American Leadership, Connecticut General Assembly work, and the Budget Bridge Foundation, Veera directs our legislative strategy so that responsible AI standards are written into public policy.",
    linkedin: "https://www.linkedin.com/in/veera-gurusamy-1910a1344/",
  },
];

const values = [
  ["Transparency", "We practice what we preach, keeping our own processes and decisions open."],
  ["Inclusion", "We seek out diverse perspectives, especially from communities most affected by AI systems."],
  ["Evidence-based", "Our recommendations are grounded in rigorous research and real-world experience."],
  ["Collaboration", "We believe multi-stakeholder partnership is what creates lasting change."],
];

const gap = [
  { n: "80%", lead: "of US teens", body: "believe lawmakers should address the dangers of AI through legislation, ranking it ahead of climate change and inequality.", source: "Time / Center for Youth and AI, 2024" },
  { n: "43%", lead: "of countries", body: "believe current AI regulation is adequate. Legal frameworks are not keeping pace with generative technology.", source: "Statista, 2025" },
];

function Rule() {
  return <div className="rule" aria-hidden="true" />;
}

export default function AboutPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Layout>
      <PageHero
        title="Technology that serves democracy"
        sub="A youth-led, globally oriented nonprofit working where AI ethics, public policy, and education meet."
      />

      {/* Manifesto */}
      <section className="container-x pb-16 md:pb-24">
        <Reveal className="mx-auto max-w-[760px] space-y-7 text-[20px] leading-[1.6] tracking-[-0.3px] text-ink-soft sm:text-[24px] sm:leading-[1.55] sm:tracking-[-0.5px]">
          <p>
            We believe artificial intelligence should be developed and governed through <span className="chip-hl">inclusive, youth-led frameworks</span> that respect human rights, promote transparency, and protect democratic institutions.
          </p>
          <p>
            Our mission is to close the gap between <span className="chip-hl">rapid technological acceleration</span> and <span className="chip-hl">responsible public oversight</span>. Through education, civic dialogue, and multilateral policy engagement, we equip the next generation to audit AI systems and shape the decisions that govern them.
          </p>
        </Reveal>
      </section>

      <Rule />

      {/* The governance gap */}
      <section className="container-x py-16 md:py-24">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="title">Why it can't wait</h2>
          <p className="subline mt-3 max-w-[520px]">Young people are asking for rules. Most governments say the rules they have are not enough.</p>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:mt-16">
          {gap.map((g, i) => (
            <Reveal key={g.n} y={40} delay={i * 90} className={(i === 0 ? "card-blue" : "card-soft") + " flex flex-col p-8 lg:p-10"}>
              <p className={"text-[64px] font-medium leading-none tracking-[-2.4px] tabular sm:text-[80px] " + (i === 0 ? "text-white" : "text-ink")}>{g.n}</p>
              <p className={"mt-6 text-[19px] leading-[1.45] tracking-[-0.3px] " + (i === 0 ? "text-white/85" : "text-sub")}>
                <span className={"font-medium " + (i === 0 ? "text-white" : "text-ink")}>{g.lead}</span> {g.body}
              </p>
              <p className={"mt-auto pt-8 text-[13px] " + (i === 0 ? "text-white/65" : "text-sub")}>Source: {g.source}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Rule />

      {/* Leadership */}
      <section id="leadership" className="container-x scroll-mt-24 py-16 md:py-24">
        <Reveal>
          <h2 className="title">Leadership</h2>
          <p className="subline mt-3 max-w-xl">Guiding our governance agenda, legislative advocacy, and youth-led policy frameworks.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[464px_1fr] lg:gap-[72px]">
          <Reveal y={30} className="card-lav mx-auto w-full max-w-[464px] self-start p-[18px] xl:p-[22px]">
            <div className="inner-sheet overflow-hidden p-1.5">
              <img src={founder} alt="Long Nguyen, founder and director of TruthInTech" loading="lazy" className="aspect-[4/5] w-full rounded-[8px] object-cover object-top" />
            </div>
          </Reveal>
          <div className="lg:pt-4">
            <Reveal>
              <p className="text-[15px] text-sub">Founder &amp; Director</p>
              <h3 className="mt-1 text-[32px] font-medium tracking-[-1.2px] text-ink sm:text-[40px]">Long Nguyen</h3>
              <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-ink-soft sm:text-[18px]">
                Long founded TruthInTech to address critical governance and accountability gaps in artificial intelligence. As a UN SDSN Youth Delegate, Long has represented youth AI perspectives at UNGA80, the United Nations STI Forum, and UNESCO's Learning Planet conference in Paris.
              </p>
              <a href="https://www.linkedin.com/in/long-nguyen4/" target="_blank" rel="noopener noreferrer" className="link-accent mt-5 inline-flex items-center gap-1.5 text-[15px]">
                LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>

            {leaders.map((l) => (
              <Reveal key={l.name} className="mt-12 flex flex-col gap-6 border-t border-[rgb(var(--line)/0.08)] pt-10 sm:flex-row">
                <img src={l.img} alt={l.name} loading="lazy" className="h-28 w-28 shrink-0 rounded-[18px] object-cover ring-1 ring-black/5" />
                <div>
                  <p className="text-[15px] text-sub">{l.role}</p>
                  <h3 className="mt-1 text-[24px] font-medium tracking-[-0.6px] text-ink">{l.name}</h3>
                  <p className="mt-0.5 text-[14px] text-sub">{l.focus}</p>
                  <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-ink-soft">{l.bio}</p>
                  <a href={l.linkedin} target="_blank" rel="noopener noreferrer" className="link-accent mt-4 inline-flex items-center gap-1.5 text-[15px]">
                    LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Rule />

      {/* Global reach */}
      <section id="where" className="container-x scroll-mt-24 py-16 md:py-24">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="title">Where we work</h2>
          <p className="subline mt-3 max-w-[520px]">Chapters, fellowships, and educational programs spanning 20+ countries. Select a country to see what we do there.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <Reveal y={40} className="card-lav p-3 sm:p-6">
            <div className="inner-sheet p-2 sm:p-4">
              <WorldMap selected={selected} onSelect={setSelected} />
            </div>
          </Reveal>
          <Reveal>
            <ul className="border-t border-[rgb(var(--line)/0.08)]">
              {Object.entries(activeLocations).map(([code, loc]) => (
                <li key={code} className="border-b border-[rgb(var(--line)/0.08)]">
                  <button
                    type="button"
                    onClick={() => setSelected(selected === code ? null : code)}
                    aria-pressed={selected === code}
                    className={cn("w-full py-4 text-left transition-colors", selected === code ? "text-ink" : "text-ink-soft hover:text-ink")}
                  >
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="text-[16px] font-medium">{LOCATION_NAMES[code] ?? code.toUpperCase()}</span>
                      <span className={cn("text-[13px]", selected === code ? "text-blue" : "text-sub")}>{loc.typeName}</span>
                    </span>
                    {selected === code && <span className="mt-2 block text-[14.5px] leading-relaxed text-sub">{loc.details}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Rule />

      {/* Values */}
      <section className="container-x py-16 md:py-24">
        <div>
          <Reveal>
            <h2 className="title title-sm">Our values</h2>
            <p className="subline mt-4 max-w-xl">The principles behind every recommendation we make and every room we convene.</p>
          </Reveal>
          <dl className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60} className="border-t border-[rgb(var(--line)/0.08)] py-6">
                <dt className="text-[19px] font-medium tracking-[-0.4px] text-ink">{t}</dt>
                <dd className="mt-2 text-[16px] leading-[1.6] text-sub">{d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Partnership */}
      <section className="container-x pb-8">
        <Reveal y={40} className="card-soft grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[28px] font-medium tracking-[-1.12px] text-ink sm:text-[32px]">Partner with us</h2>
            <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-sub">
              We work with academic institutions, civil society organizations, government bodies, and technology companies.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Partnership%20with%20TruthInTech`} className="btn btn-primary">Become a partner</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-secondary">Contact us</a>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </Layout>
  );
}
