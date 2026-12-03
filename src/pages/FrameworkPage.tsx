import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Download } from "@/components/icons";
import { ActionPlan } from "@/components/site/ActionPlan";
import ActionPdfLayout from "./ActionPdfLayout";
import { cn } from "@/lib/utils";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/site/Section";
import { CtaBand } from "@/components/site/CtaBand";
import { frameworkSteps } from "@/content/framework";
import { CONTACT_EMAIL } from "@/content/site";

function Tabs() {
  const tabs = [
    { to: "/framework", label: "The Standard", end: true },
    { to: "/framework/action", label: "Action plan", end: false },
  ];
  return (
    <div role="tablist" aria-label="Framework sections" className="mx-auto mt-9 inline-flex rounded-full bg-[#19191d] p-1 shadow-[0_10px_30px_-12px_rgba(25,25,29,0.5)] dark:bg-white/10">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.end}
          role="tab"
          className={({ isActive }) =>
            cn(
              "inline-flex h-10 items-center rounded-full px-5 text-[14.5px] font-medium transition-colors",
              isActive ? "bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.2)]" : "text-white/70 hover:text-white",
            )
          }
        >
          {t.label}
        </NavLink>
      ))}
    </div>
  );
}

/** The 11 principles: a sticky panel spells the word and marks the principle in view. */
function Principles() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = frameworkSteps.map((_, i) => document.getElementById(`p-${i + 1}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.id.slice(2)) - 1);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const cur = frameworkSteps[active];
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
      <div className="hidden lg:block">
        <div className="card-lav sticky top-10 flex h-[calc(100vh-80px)] max-h-[760px] min-h-[540px] flex-col justify-between p-10 [container-type:inline-size]" aria-hidden="true">
          <p className="flex whitespace-nowrap font-serif text-[11.4cqi] font-medium leading-none tracking-[-0.02em]">
            {frameworkSteps.map((s, i) => (
              <a
                key={i}
                href={`#p-${i + 1}`}
                tabIndex={-1}
                className={"transition-colors duration-300 " + (i === active ? "text-blue" : "text-white/80 hover:text-ink-soft dark:text-white/15")}
              >
                {s.letter}
              </a>
            ))}
          </p>
          <ol className="my-8 grid grid-cols-2 gap-x-6 gap-y-0.5 text-[15px]">
            {frameworkSteps.map((st, i) => (
              <li key={i}>
                <a
                  href={`#p-${i + 1}`}
                  tabIndex={-1}
                  className={"flex items-baseline gap-3 rounded-[10px] px-2.5 py-1.5 transition-colors " + (i === active ? "bg-white/80 text-ink dark:bg-white/10" : "text-ink-soft/70 hover:text-ink")}
                >
                  <span className={"w-4 font-serif text-[17px] font-medium " + (i === active ? "text-blue" : "")}>{st.letter}</span>
                  {st.title}
                </a>
              </li>
            ))}
          </ol>
          <div className="rounded-[20px] bg-white p-7 shadow-[0_24px_48px_-28px_rgba(60,80,150,0.5)] dark:bg-[#14171f]">
            <p className="text-[13px] text-sub tabular">{String(active + 1).padStart(2, "0")} of 11</p>
            <p className="mt-2 text-[28px] font-medium tracking-[-0.9px] text-ink">{cur.title}</p>
            <p className="mt-3 min-h-[3.2em] text-[16px] leading-[1.6] text-sub">{cur.description}</p>
            <div className="mt-5 h-1 overflow-hidden rounded-full bg-lav dark:bg-white/10">
              <div className="h-full rounded-full bg-blue transition-[width] duration-500 ease-out" style={{ width: `${((active + 1) / 11) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <ol className="border-t border-[rgb(var(--line)/0.08)]">
        {frameworkSteps.map((step, i) => (
          <li key={i} id={`p-${i + 1}`} className="grid scroll-mt-10 grid-cols-[52px_1fr] gap-x-4 border-b border-[rgb(var(--line)/0.08)] py-9 sm:py-12 lg:grid-cols-1">
            <span className="font-serif text-[44px] font-medium leading-none text-blue lg:hidden" aria-hidden="true">{step.letter}</span>
            <div>
              <p className="text-[13px] text-sub tabular">{String(i + 1).padStart(2, "0")} of 11</p>
              <h2 className="mt-1.5 text-[24px] font-medium tracking-[-0.7px] text-ink sm:text-[30px]">
                <span className="sr-only">{step.letter}: </span>
                {step.title}
              </h2>
              <p className="mt-3 max-w-[560px] text-[16px] leading-[1.65] text-sub text-pretty sm:text-[18px]">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function FrameworkPage({ tab = "standard" }: { tab?: "standard" | "action" }) {
  if (tab === "action") {
    return (
      <>
        <ActionPdfLayout />
        <div className="print:hidden">
          <Layout>
            <PageHero
              title="Turn AI awareness into action"
              sub="A seven-step plan for young people to map, assess, and reform one automated system in their own community, on a 90-day timeline."
            >
              <Tabs />
              <div className="mt-6">
                <button type="button" onClick={() => window.print()} className="link-accent inline-flex items-center gap-1.5 text-[15px]">
                  <Download className="h-4 w-4" /> Download the full plan as a PDF
                </button>
              </div>
            </PageHero>
            <div className="container-x pb-8 pt-4">
              <ActionPlan />
            </div>
            <CtaBand title="Ready to run it in your community?" sub="We'll help you get started." />
          </Layout>
        </div>
      </>
    );
  }

  return (
    <Layout>
      <PageHero
        title={<>The TRANSPARENT Standard</>}
        sub="Our 11-part framework for examining and advancing ethical AI governance. Each letter is a commitment we hold governments, companies, and ourselves to."
      >
        <Tabs />
      </PageHero>

      <section className="container-x pb-24 sm:pb-[128px]">
        <Principles />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-24">
          <div className="card-blue flex flex-col p-8 lg:p-10">
            <h2 className="text-[28px] font-medium tracking-[-1.12px]">Put it to work</h2>
            <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-white/85">
              The action plan turns these principles into seven concrete steps for auditing one real system in your community.
            </p>
            <Link to="/framework/action" className="btn btn-secondary mt-8 self-start">
              Open the action plan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="card-soft flex flex-col p-8 lg:p-10">
            <h2 className="text-[28px] font-medium tracking-[-1.12px] text-ink">Adopt the framework</h2>
            <p className="mt-3 max-w-[420px] text-[17px] leading-relaxed text-sub">
              Schools, chapters, and organizations can adopt the TRANSPARENT Standard as a shared reference for AI governance.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}?subject=Adopting%20the%20TRANSPARENT%20Standard`} className="btn btn-secondary mt-8 self-start">
              Talk to us about adopting it
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
