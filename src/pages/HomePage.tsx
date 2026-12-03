import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Learn, Write, Photos, Place } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { HeroDemo } from "@/components/site/HeroDemo";
import { Reveal } from "@/components/motion/Reveal";
import { Faq } from "@/components/site/Faq";
import { PartnerMarquee } from "@/components/site/PartnerMarquee";
import { CtaBand } from "@/components/site/CtaBand";
import { CONTACT_EMAIL } from "@/content/site";
import { frameworkSteps } from "@/content/framework";
import unStiGroup from "@/assets/un_sti_group.png";
import unStiMeeting from "@/assets/un_sti_meeting.png";
import unStiPortrait from "@/assets/un_sti_portrait.png";
import ungaGroup from "@/assets/unga-group.png";
import ungaPerson from "@/assets/unga-person.png";
import ungaPanel from "@/assets/unga-panel.jpg";
import ungaSummit from "@/assets/unga-summit.jpg";
import kietAudience from "@/assets/kiet-audience.png";
import kietInauguration from "@/assets/kiet-inauguration.png";
import kietVeritas from "@/assets/kiet-veritas.png";
import kietVirtual from "@/assets/kiet-virtual.png";


const faqs = [
  {
    q: "What is TruthInTech?",
    a: "TruthInTech is a youth-led 501(c)(3) nonprofit working at the intersection of AI ethics, public policy, and education. We educate communities, develop practical AI policy frameworks, and bring youth perspectives into the forums where AI governance is decided.",
  },
  {
    q: "What is the TRANSPARENT Standard?",
    a: (
      <>
        An 11-part policy framework for examining and advancing ethical AI governance, from Truth and Representation to Equity and Trust.{" "}
        <Link to="/framework" className="link-accent">Read the framework</Link>.
      </>
    ),
  },
  {
    q: "How do I audit an AI system in my own community?",
    a: (
      <>
        Use our action plan. It walks you through seven steps, from mapping one real system to proposing improvements, on a 30, 60 and 90 day timeline, and drafts the letter for you.{" "}
        <Link to="/framework/action" className="link-accent">Open the action plan</Link>.
      </>
    ),
  },
  {
    q: "Do I need a legal or technical background?",
    a: "No. The action plan was written for students. Every step has instructions, examples, and a template, and the letter it drafts uses plain, formal language an institution is expected to answer.",
  },
  {
    q: "Where does TruthInTech work?",
    a: "Our programs, chapters and partnerships span 20+ countries, including the United States, India, France, Belgium, Kenya, Zimbabwe, and Jamaica.",
  },
  {
    q: "Can my school or organization partner with you?",
    a: (
      <>
        Yes. We work with academic institutions, civil society organizations, and international bodies. Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="link-accent">{CONTACT_EMAIL}</a> and tell us what you have in mind.
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative flex flex-col items-center overflow-hidden pb-6 lg:pb-0">
      {/* sky, painting, and Cluely's radial fade to the page */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, var(--sky-0) 0px, var(--sky-1) 100px, var(--sky-2) 250px, var(--sky-3) 380px, var(--sky-4) 470px, hsl(var(--background)) 900px)" }} />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[250px] aspect-[2400/1271] w-[1000px] -translate-x-1/2 bg-cover bg-top sm:top-[270px] sm:w-[1200px] lg:top-[268px] lg:w-[max(1380px,96%)]"
        style={{
          backgroundImage: "image-set(url(/art/hodler-morning-1400.jpg) 1x, url(/art/hodler-morning-2400.jpg) 2x)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, transparent 15%, #000 23%, #000 45%, transparent 70%)",
          maskImage: "linear-gradient(180deg, transparent 0%, transparent 15%, #000 23%, #000 45%, transparent 70%)",
          filter: "var(--art-filter)",
        }}
      />
      {/* low sun on the horizon, right of center (Cluely's sits at x 77%, y 455) */}
      <div aria-hidden="true" className="absolute left-[76.7%] top-[455px] hidden h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:block dark:opacity-25" style={{ background: "radial-gradient(circle, #ffffff 0%, #ffffff 15.5%, rgba(255,255,255,0.85) 17.5%, rgba(255,252,240,0.45) 30%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0) 70%)" }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-[440px] h-[60px] dark:opacity-20" style={{ background: "radial-gradient(45% 50% at 70% 50%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)" }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(87.76% 87.72% at 50% 9.2%, rgba(255,255,255,0) 41.36%, hsl(var(--background)) 71.93%)" }} />

      <div className="relative flex w-full flex-col items-center px-5 pt-[108px] text-center lg:pt-32">
        <h1 className="font-serif text-[52px] font-medium leading-[0.96] tracking-[-1px] text-white [text-shadow:0_1px_24px_rgba(20,60,130,0.18)] sm:text-[68px] lg:text-[80px]">
          Youth holding
          <br />
          AI accountable
        </h1>
        <div aria-hidden="true" className="mt-5 h-px w-[260px] bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.55),rgba(255,255,255,0))] sm:w-[420px]" />
        <p className="hero-sub mt-5 max-w-[560px] text-[17px] font-medium leading-[1.4] tracking-[-0.38px] text-white sm:text-[19px]">
          A youth-led nonprofit teaching communities how AI decides, and writing the rules that hold it to account
        </p>
        <div className="hero-cta mt-8">
          <Link to="/framework" className="btn btn-primary">
            Explore the framework
          </Link>
        </div>
      </div>

      <div className="relative mt-14 w-full px-3 [perspective:800px] sm:px-5 lg:mt-[72px] lg:px-8">
        <div className="mx-auto flex max-w-6xl justify-center">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

function Rule() {
  return <div className="rule" aria-hidden="true" />;
}

function InlinePill({ icon: Icon, children, tone = "light" }: { icon: typeof Learn; children: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={
        "mx-1 inline-flex translate-y-[-2px] items-center gap-1.5 rounded-full px-2.5 py-0.5 align-middle " +
        (tone === "light" ? "bg-white/25 ring-1 ring-inset ring-white/40" : "bg-white text-ink shadow-[0_1px_2px_rgba(25,25,29,0.06)] ring-1 ring-[rgb(var(--line)/0.06)] dark:bg-white/10 dark:text-ink")
      }
    >
      <Icon className="h-[0.8em] w-[0.8em]" aria-hidden="true" />
      {children}
    </span>
  );
}

function HowItWorks() {
  const reach = [
    ["6,000+", "people reached"],
    ["20+", "countries"],
    ["3", "UN forums"],
  ];
  return (
    <section className="container-x flex flex-col gap-11 py-16 md:py-24">
      <Reveal>
        <h2 className="title">How TruthInTech holds AI to account</h2>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
        <Reveal y={40} className="card-blue relative flex flex-col overflow-hidden p-7 lg:p-8 xl:p-10">
          <h3 className="text-[24px] font-medium leading-[1.25] tracking-[-0.5px] sm:text-[28px]">
            Youth <InlinePill icon={Learn}>learn</InlinePill> how AI decides for them
          </h3>
          <p className="mt-4 max-w-[480px] text-[17px] leading-[1.5] text-white/90 sm:text-[18px]">
            Workshops and school programs that show communities where automated systems already shape their lives.
          </p>
          <dl className="mt-7 grid grid-cols-3 divide-x divide-white/20 rounded-[16px] bg-white/10 py-4 ring-1 ring-inset ring-white/20">
            {reach.map(([n, l]) => (
              <div key={l} className="px-4 text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="text-[28px] font-medium leading-none tracking-[-1px] text-white tabular sm:text-[34px]">{n}</dd>
                <dd className="mt-1.5 text-[13px] text-white/75">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 grid min-h-[240px] flex-1 grid-cols-3 grid-rows-2 gap-2.5">
            {[
              { src: ungaPanel, label: "UNGA80 week, New York", cls: "col-span-2 row-span-2" },
              { src: kietInauguration, label: "Off-Grid Hackathon, KIET", cls: "" },
              { src: kietVeritas, label: "Student showcase, KIET", cls: "" },
            ].map((p) => (
              <figure key={p.label} className={"relative overflow-hidden rounded-[14px] ring-1 ring-white/25 " + p.cls}>
                <img src={p.src} alt={p.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/55 to-transparent px-2.5 pb-2 pt-6 text-[12px] text-white">{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal y={40} delay={90} className="card-soft relative flex flex-col overflow-hidden p-7 lg:p-8 xl:p-10">
          <h3 className="text-[24px] font-medium leading-[1.25] tracking-[-0.5px] text-[#263043] dark:text-ink sm:text-[28px]">
            When a system fails them, youth <InlinePill icon={Write} tone="dark">write</InlinePill> the fix
          </h3>
          <p className="mt-4 max-w-[480px] text-[17px] leading-[1.5] text-sub sm:text-[18px]">
            The action plan turns a concern into a formal letter an institution is expected to answer.
          </p>

          <div className="mt-auto pt-8">
            <div className="rounded-[18px] bg-white p-5 shadow-[0_24px_48px_-24px_rgba(40,55,110,0.45),0_0_0_1px_rgba(25,25,29,0.05)] dark:bg-[#14171f] dark:shadow-none dark:ring-1 dark:ring-white/10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] tracking-[0.08em] text-sub">STEP 05 · REQUEST LETTER</p>
                <span className="rounded-full bg-lav px-2 py-0.5 text-[11px] text-ink-soft dark:bg-white/10">Template</span>
              </div>
              <p className="mt-3 font-serif text-[22px] font-medium leading-[1.2] text-ink">Request for an impact assessment</p>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-soft">
                Our team recently concluded an initial, systematic review of the outcomes produced by{" "}
                <mark className="rounded-[3px] bg-[#fff0b3] px-0.5 text-ink dark:bg-[#5a4a10] dark:text-white">Automated exam flags</mark>. We request documentation of the vendor-supplied disparate impact assessments, and a brief meeting with your office.
              </p>
              <ol className="mt-4 grid grid-cols-3 gap-2 border-t border-[rgb(var(--line)/0.08)] pt-4 text-[12px]" aria-label="What the letter is built from">
                {["Map the system", "Assess impact", "Engage"].map((t, i) => (
                  <li key={t} className="flex items-center gap-1.5 text-ink-soft">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lav text-[10px] text-ink tabular dark:bg-white/10">{[1, 2, 5][i]}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
            <Link to="/framework/action#step-5" className="btn btn-secondary mt-5">
              Open the letter template <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const forums = [
  {
    id: "sti",
    name: "UN STI Forum",
    where: "United Nations, New York · 2026",
    body: "High-level multilateral discussions on AI governance, digital infrastructure, and the SDGs.",
    photos: [
      { src: unStiGroup, alt: "The TruthInTech delegation at the UN Science, Technology and Innovation Forum 2026", pos: "object-[50%_40%]" },
      { src: unStiMeeting, alt: "A multilateral working session at the UN STI Forum" },
      { src: unStiPortrait, alt: "Long Nguyen in the UN STI Forum assembly hall", pos: "object-[50%_30%]" },
    ],
  },
  {
    id: "unga",
    name: "UNGA80 Assembly Week",
    where: "UN General Assembly, New York",
    body: "Youth AI perspectives at Columbia, the UN SDSN, Cornell, and Deloitte's Climate Week.",
    photos: [
      { src: ungaGroup, alt: "Youth delegates with the Sustainable Development Goals during UNGA80 week" },
      { src: ungaPerson, alt: "Long Nguyen at Foreign Policy's Future of AI and Tech event", pos: "object-top" },
      { src: ungaSummit, alt: "TruthInTech at Deloitte's Horizons Climate Week 2025 in New York" },
    ],
  },
  {
    id: "kiet",
    name: "Off-Grid Hackathon",
    where: "KIET University, India",
    body: "Mentorship and technical workshops for 2,000+ university students.",
    photos: [
      { src: kietAudience, alt: "Students at TruthInTech's session at KIET University" },
      { src: kietInauguration, alt: "Inauguration ceremony of the Off-Grid Hackathon at KIET" },
      { src: kietVirtual, alt: "A virtual mentorship session with hackathon teams" },
    ],
  },
];

function FromTheUn() {
  const [active, setActive] = useState(0);
  const f = forums[active];
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + forums.length) % forums.length;
    setActive(next);
    document.getElementById(`forum-tab-${forums[next].id}`)?.focus();
  };
  return (
    <section id="impact" className="container-x scroll-mt-24 py-16 md:py-24">
      <Reveal className="flex flex-col items-center text-center">
        <h2 className="title">From the UN to the classroom</h2>
        <p className="subline mt-3 max-w-[560px]">Where TruthInTech has shown up, and what we brought with us.</p>
      </Reveal>

      <Reveal y={40} className="card-lav mt-12 grid gap-4 p-3 sm:p-4 lg:mt-16 lg:grid-cols-[minmax(300px,380px)_1fr] lg:gap-5 lg:p-5">
        <div className="flex flex-col">
          <div role="tablist" aria-label="Events" aria-orientation="vertical" className="flex flex-col gap-1.5" onKeyDown={onKey}>
            {forums.map((x, i) => (
              <button
                key={x.id}
                id={`forum-tab-${x.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="forum-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={
                  "rounded-[16px] p-4 text-left transition-[background-color,box-shadow] duration-200 sm:p-5 " +
                  (i === active
                    ? "bg-white shadow-[0_12px_28px_-16px_rgba(40,55,110,0.45),0_0_0_1px_rgba(25,25,29,0.05)] dark:bg-white/10 dark:shadow-none"
                    : "hover:bg-white/50 dark:hover:bg-white/5")
                }
              >
                <span className="flex items-center gap-1.5 text-[13px] text-sub">
                  <Place className="h-3.5 w-3.5" aria-hidden="true" /> {x.where}
                </span>
                <span className="mt-1.5 block text-[19px] font-medium tracking-[-0.4px] text-ink">{x.name}</span>
                <span className={"mt-1.5 block text-[15px] leading-[1.5] text-sub " + (i === active ? "" : "hidden lg:block lg:opacity-70")}>{x.body}</span>
              </button>
            ))}
          </div>
          <Link to="/impact" className="btn btn-secondary mt-4 self-start lg:mt-auto">
            See our impact <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div id="forum-panel" role="tabpanel" aria-labelledby={`forum-tab-${f.id}`} className="overflow-hidden rounded-[16px] bg-white shadow-[0_20px_40px_-24px_rgba(40,55,110,0.5)] ring-1 ring-black/5 dark:bg-[#12151d] dark:ring-white/10">
          <div className="flex h-9 items-center gap-1.5 border-b border-[rgb(var(--line)/0.07)] px-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 flex min-w-0 items-center gap-1.5 truncate text-[12px] text-sub">
              <Photos className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {f.name} · {f.where}
            </span>
          </div>
          <div key={f.id} className="forum-photos grid h-[320px] grid-cols-[1.4fr_1fr] gap-1.5 p-1.5 sm:h-[460px] lg:h-[500px]">
            <img src={f.photos[0].src} alt={f.photos[0].alt} className={"h-full min-h-0 w-full rounded-[10px] object-cover " + (f.photos[0].pos ?? "")} />
            <div className="grid min-h-0 grid-rows-2 gap-1.5">
              {f.photos.slice(1).map((p) => (
                <img key={p.alt} src={p.src} alt={p.alt} className={"h-full min-h-0 w-full rounded-[10px] object-cover " + (p.pos ?? "")} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-14 flex flex-col items-center text-center">
        <p className="text-[13px] text-sub">In partnership and dialogue with</p>
      </Reveal>
      <div className="mt-5">
        <PartnerMarquee />
      </div>
    </section>
  );
}

function Standard() {
  const stats = [
    { n: "11", unit: "", title: "Principles", body: "Each letter of TRANSPARENT is a commitment we hold governments, companies, and ourselves to." },
    { n: "7", unit: "steps", title: "Action plan", body: "Map, assess, translate, analyze, engage, propose, and sustain. One real system at a time." },
    { n: "90", unit: "days", title: "From concern to change", body: "Built for students, not lobbyists. No legal background required." },
  ];
  return (
    <section className="container-x py-16 md:py-24">
      <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal y={20} className="card-lav order-2 flex items-center justify-center p-5 sm:p-10 lg:order-1 lg:p-12">
          <div className="w-full max-w-[500px] rounded-[20px] bg-white p-6 shadow-[0_24px_48px_-24px_rgba(60,80,150,0.5),0_0_0_6px_rgba(255,255,255,0.5)] sm:p-7 dark:bg-[#14171f] dark:shadow-none dark:ring-1 dark:ring-white/10">
            <p className="text-[12px] text-sub">Policy framework · 11 principles</p>
            <p className="mt-1.5 text-[24px] font-medium leading-tight tracking-[-0.6px] text-ink">The TRANSPARENT Standard</p>
            <ol className="mt-5 grid grid-cols-1 gap-x-6 border-t border-[rgb(var(--line)/0.08)] pt-4 sm:grid-cols-2">
              {frameworkSteps.map((s, i) => (
                <li key={i} className="flex items-baseline gap-3 border-b border-[rgb(var(--line)/0.06)] py-2.5 text-[14px]">
                  <span className="w-4 font-serif text-[18px] font-medium leading-none text-blue">{s.letter}</span>
                  <span className="text-ink-soft">{s.title}</span>
                </li>
              ))}
              <li className="flex items-center py-2.5">
                <Link to="/framework" className="link-accent inline-flex items-center gap-1 text-[14px]">
                  Read all 11 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ol>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col lg:order-2">
          <Reveal>
            <h2 className="title title-md">Built to be used, not admired</h2>
          </Reveal>
          <dl className="mt-6 lg:mt-8">
            {stats.map((s, i) => (
              <Reveal key={s.title} delay={i * 80} className="grid grid-cols-[96px_1fr] items-baseline gap-5 border-b border-[rgb(var(--line)/0.08)] py-6 sm:grid-cols-[150px_1fr]">
                <dt className="text-[44px] font-medium leading-none tracking-[-1.8px] text-ink tabular sm:text-[52px]">
                  {s.n}
                  {s.unit && <span className="ml-1 text-[18px] tracking-[-0.4px] text-sub sm:text-[20px]">{s.unit}</span>}
                </dt>
                <dd>
                  <p className="text-[20px] font-medium leading-tight tracking-[-0.5px] text-ink sm:text-[22px]">{s.title}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-sub sm:text-[16px]">{s.body}</p>
                </dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <Link to="/framework" className="btn btn-primary">
              Read the standard
            </Link>
            <Link to="/framework/action" className="btn btn-secondary">
              Open the action plan <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <Layout headerTone="white">
      <Hero />
      <Rule />
      <HowItWorks />
      <Rule />
      <FromTheUn />
      <Rule />
      <Standard />
      <Rule />
      <Faq items={faqs} />
      <CtaBand />
    </Layout>
  );
}
