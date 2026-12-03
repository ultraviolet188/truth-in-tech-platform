import { ReactNode, useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, Copy, Download, Mail } from "@/components/icons";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/content/site";

const STEPS = [
  "System mapping",
  "Impact assessment",
  "System translation",
  "Governance analysis",
  "Stakeholder engagement",
  "Propose improvements",
  "Sustain & scale",
];

function Step({ n, title, intro, children, aside }: { n: number; title: string; intro: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section id={`step-${n}`} className="scroll-mt-20 border-b border-[rgb(var(--line)/0.08)] py-14 last:border-0 sm:py-20 lg:scroll-mt-10">
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-[44px] font-medium leading-none text-lav-2 tabular sm:text-[56px] dark:text-white/20" aria-hidden="true">
          {String(n).padStart(2, "0")}
        </span>
        <p className="text-[14px] text-sub">
          <span className="sr-only">Step {n}: </span>
          {STEPS[n - 1]}
        </p>
      </div>
      <h2 className="mt-4 text-[30px] font-medium leading-[1.15] tracking-[-1.1px] text-ink sm:text-[38px]">{title}</h2>
      <div className="subline mt-3 max-w-[620px]">{intro}</div>
      {children && <div className="mt-7 max-w-[620px]">{children}</div>}
      {aside && <div className="card-lav mt-9 p-3 sm:p-5">{aside}</div>}
    </section>
  );
}

function Disclosure({ label, openLabel, children }: { label: string; openLabel?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="surface overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium hover:bg-lav/40"
      >
        {open && openLabel ? openLabel : label}
        <ChevronDown className={cn("h-4 w-4 text-sub transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="border-t border-[rgb(var(--line)/0.08)] px-5 py-5 text-[15px] leading-relaxed text-ink-soft">{children}</div>}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
          <Check className="mt-1 h-4 w-4 shrink-0 text-blue" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

export function ActionPlan() {
  const [active, setActive] = useState(1);
  const [params] = useSearchParams();
  // The home page hero hands a system name over as ?system=..., so the reader picks up where they typed.
  const [system, setSystem] = useState(() => (params.get("system") ?? "").slice(0, 120));
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [proposal, setProposal] = useState("");
  const letterCopy = useCopy();
  const proposalCopy = useCopy();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight / 3;
      for (let i = STEPS.length; i >= 1; i--) {
        const el = document.getElementById(`step-${i}`);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) {
          setActive(i);
          return;
        }
      }
      setActive(1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const systemName = system.trim() || "[System Name]";
  const letter = useMemo(
    () =>
      `Subject: Formal request for procedural clarification regarding ${systemName}

Dear [Decision-Maker],

Our team recently concluded an initial, systematic review of the outcomes produced by ${systemName}. We identified significant procedural anomalies originating from the system's processing logic that affect [Impacted Group].

In line with this institution's policy guaranteeing [Manual Review], we request documentation of the vendor-supplied disparate impact assessments that validate this software's thresholds.

We would also welcome a brief, structured meeting with your office to discuss our findings.

Respectfully,
[Your Organization]`,
    [systemName],
  );

  const assessment = [
    ["fairness", "Fairness", "Are outcomes equitable?"],
    ["accessibility", "Accessibility", "Can all users navigate it?"],
    ["consistency", "Consistency", "Does it perform reliably?"],
    ["clarity", "Clarity", "Are results explainable?"],
  ];
  const checkedCount = Object.values(checks).filter(Boolean).length;

  const proposalMail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Action plan proposal: ${systemName}`)}&body=${encodeURIComponent(
    `System: ${systemName}\n\nProposal:\n${proposal || "(write your recommendation here)"}`,
  )}`;

  return (
    <div>
      {/* Why this exists */}
      <div className="grid gap-4 pb-10 sm:grid-cols-3 sm:gap-5 sm:pb-14">
        {[
          ["The practical issue.", "Automated systems are deciding real-world outcomes right now, while external oversight remains slow."],
          ["The youth advantage.", "A digitally native generation can interrogate these systems and turn technical failures into human stories."],
          ["Execution first.", "This plan skips the slow legislative route and focuses on reforming one deployed system at a time."],
        ].map(([lead, body]) => (
          <p key={lead} className="card-soft !rounded-[24px] p-6 text-[16px] leading-[1.6] text-sub">
            <span className="block text-[18px] font-medium tracking-[-0.3px] text-ink">{lead.replace(".", "")}</span>
            <span className="mt-2 block">{body}</span>
          </p>
        ))}
      </div>

      {/* Step navigator: a sticky bar on small screens, a rail with progress on large ones. */}
      <nav aria-label="Action plan steps" className="sticky top-0 z-30 -mx-5 border-b border-[rgb(var(--line)/0.08)] bg-background px-5 sm:-mx-8 sm:px-8 lg:hidden">
        <ol className="flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
          {STEPS.map((s, i) => (
            <li key={s} className="shrink-0">
              <a
                href={`#step-${i + 1}`}
                aria-current={active === i + 1 ? "step" : undefined}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-full px-3 text-[13px] font-medium transition-colors",
                  active === i + 1 ? "bg-ink text-background" : "text-sub hover:text-ink",
                )}
              >
                <span className="tabular">{i + 1}</span>
                <span>{s}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="lg:grid lg:grid-cols-[230px_1fr] lg:gap-16 xl:gap-24">
        <nav aria-label="Action plan steps" className="hidden lg:block">
          <ol className="sticky top-10 mt-20">
            {STEPS.map((s, i) => {
              const state = active === i + 1 ? "now" : active > i + 1 ? "done" : "next";
              return (
                <li key={s} className="relative pb-1 pl-9">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className={cn("absolute left-[11px] top-7 h-[calc(100%-16px)] w-px", state === "done" ? "bg-blue/60" : "bg-[rgb(var(--line)/0.12)]")} />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-2 flex h-[23px] w-[23px] items-center justify-center rounded-full text-[11px] tabular transition-colors",
                      state === "now" && "bg-blue text-white shadow-[0_4px_12px_-4px_rgba(28,56,234,0.6)]",
                      state === "done" && "bg-blue/10 text-blue",
                      state === "next" && "bg-background text-sub ring-1 ring-inset ring-[rgb(var(--line)/0.18)]",
                    )}
                  >
                    {state === "done" ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  <a
                    href={`#step-${i + 1}`}
                    aria-current={state === "now" ? "step" : undefined}
                    className={cn("block py-2 text-[15px] leading-snug transition-colors", state === "now" ? "font-medium text-ink" : "text-sub hover:text-ink")}
                  >
                    {s}
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="min-w-0">
      <Step
        n={1}
        title="Identify your target"
        intro="Pick one real, influenceable system in your direct environment: something that tracks behavior, filters applications, or answers people automatically."
        aside={
          <div className="space-y-4">
            <div className="surface p-5">
              <label htmlFor="system-name" className="text-[13px] font-medium text-sub">
                Your system
              </label>
              <input
                id="system-name"
                type="text"
                value={system}
                onChange={(e) => setSystem(e.target.value)}
                placeholder="e.g. Automated Canvas exam flags"
                className="mt-2 h-12 w-full rounded-xl border border-[rgb(var(--line)/0.14)] bg-background px-4 text-[16px] text-ink placeholder:text-sub/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/25"
              />
              <p className="mt-2 text-[13px] text-sub">We'll use this name in your letter and proposal below.</p>
            </div>
            <Disclosure label="See example systems">
              <Bullets items={["Hiring and resume applicant filters", "Scholarship processing algorithms", "Municipal response chatbots"]} />
            </Disclosure>
          </div>
        }
      />

      <Step
        n={2}
        title="Evaluate outcomes"
        intro="Gather specific outcome data from the people the system affects, to show whether disparities actually exist."
        aside={
          <div className="surface p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[15px] font-medium">Assessment matrix</p>
              <p className="text-[13px] text-sub tabular">{checkedCount} of 4 reviewed</p>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {assessment.map(([key, label, q]) => (
                <li key={key}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={!!checks[key]}
                    onClick={() => setChecks((c) => ({ ...c, [key]: !c[key] }))}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl p-3.5 text-left ring-1 ring-inset transition-colors",
                      checks[key] ? "bg-blue/10 ring-blue/40" : "ring-[rgb(var(--line)/0.1)] hover:bg-lav/40",
                    )}
                  >
                    <span className={cn("mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md ring-1 ring-inset", checks[key] ? "bg-blue text-white ring-blue" : "ring-[rgb(var(--line)/0.25)]")}>
                      {checks[key] && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span>
                      <span className="block text-[14.5px] font-medium">{label}</span>
                      <span className="block text-[13.5px] text-sub">{q}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Bullets items={["Request specific anomaly logs", "Compare baseline and marginalized outcomes", "Preserve timestamped instances"]} />
      </Step>

      <Step
        n={3}
        title="Demystify the logic"
        intro="Drop the jargon. Translate the path an algorithmic decision takes, from what goes in to what comes out."
        aside={
          <div className="space-y-4">
            <ol className="grid gap-3 sm:grid-cols-3">
              {[
                ["Inputs", "Biometrics, resumes, triggers"],
                ["Process", "Logic evaluated against a threshold"],
                ["Outputs", "Approval, denial, or a flag"],
              ].map(([t, sub], i) => (
                <li key={t} className="surface p-4">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue/10 text-[12px] font-medium text-blue tabular">{i + 1}</span>
                  <p className="mt-3 text-[15px] font-medium">{t}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-sub">{sub}</p>
                </li>
              ))}
            </ol>
            <Disclosure label="See an example breakdown">
              <p className="font-medium text-ink">Video interview filter</p>
              <dl className="mt-3 space-y-2">
                <div><dt className="inline font-medium text-ink">Input: </dt><dd className="inline">An applicant uploads a 3-minute video response.</dd></div>
                <div><dt className="inline font-medium text-ink">Process: </dt><dd className="inline">Vendor software compares speech patterns against a corporate “success” dataset.</dd></div>
                <div><dt className="inline font-medium text-ink">Output: </dt><dd className="inline">A pass or fail that routes the applicant instantly.</dd></div>
              </dl>
            </Disclosure>
          </div>
        }
      />

      <Step
        n={4}
        title="Examine oversight"
        intro="Compare what the system actually does with the institution's own written rules."
        aside={
          <dl className="surface divide-y divide-[rgb(var(--line)/0.08)] px-5 sm:px-6">
            {[
              ["Rules", "Find policies that require human review, equal access, or due process."],
              ["Gaps", "Show exactly where the software bypasses the human procedure that was promised."],
              ["Decision-makers", "Identify the administrator whose responsibility the system overrides."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="text-[15px] font-medium">{t}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Step
        n={5}
        title="Initiate direct outreach"
        intro="Ask the people responsible for the system to respond formally to what you found."
        aside={
          <div className="surface overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[rgb(var(--line)/0.08)] px-5 py-3">
              <p className="text-[14px] font-medium">Executive inquiry draft</p>
              <button type="button" onClick={() => letterCopy.copy(letter)} className="btn btn-secondary btn-sm h-8 px-3 text-[13px]">
                {letterCopy.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {letterCopy.copied ? "Copied" : "Copy letter"}
              </button>
            </div>
            <pre className="whitespace-pre-wrap bg-[#f6f4ef] px-5 py-5 font-sans text-[14px] leading-relaxed text-[#2a2c30] dark:bg-[#f3f1ec]">{letter}</pre>
          </div>
        }
      >
        <p className="text-[14px] font-medium">Escalation triggers</p>
        <div className="mt-3">
          <Bullets
            items={[
              "Ask for the vendor's public disparate impact audit reports.",
              "Ask for a defined way to contest automated denials.",
              "Take the inquiry past standard IT support channels.",
            ]}
          />
        </div>
      </Step>

      <Step
        n={6}
        title="Develop specific recommendations"
        intro="Turn what you found into changes the institution can realistically adopt."
        aside={
          <div className="surface p-5">
            <label htmlFor="proposal" className="text-[15px] font-medium">
              Draft your proposal
            </label>
            <textarea
              id="proposal"
              rows={6}
              value={proposal}
              onChange={(e) => setProposal(e.target.value)}
              placeholder="Outline your recommendation here..."
              className="mt-3 w-full resize-y rounded-xl border border-[rgb(var(--line)/0.14)] bg-background px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-sub/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/25"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={proposalMail} className="btn btn-primary btn-sm">
                <Mail className="h-4 w-4" /> Send it to TruthInTech
              </a>
              <button type="button" onClick={() => proposalCopy.copy(proposal)} disabled={!proposal.trim()} className="btn btn-secondary btn-sm disabled:cursor-not-allowed disabled:opacity-50">
                {proposalCopy.copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {proposalCopy.copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        }
      >
        <Bullets
          items={[
            "Mandatory disclosure when processing is automated",
            "A clear, public explanation of how outputs are generated",
            "Accessible, human-led review and appeal",
            "Periodic third-party fairness evaluations",
          ]}
        />
      </Step>

      <Step
        n={7}
        title="Ensure continuity"
        intro="Track outcomes, share your results publicly, and widen community involvement so the oversight outlasts you."
        aside={
          <dl className="surface divide-y divide-[rgb(var(--line)/0.08)] px-5 sm:px-6">
            {[
              ["Track outcomes", "Set recurring metrics and verify compliance."],
              ["Share results", "Publish your process as a blueprint others can repeat."],
              ["Expand involvement", "Embed oversight in student bodies or unions."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-[15px] font-medium">{t}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        }
      />

        </div>
      </div>

      {/* Timeline */}
      <section className="border-t border-[rgb(var(--line)/0.08)] py-20 sm:py-28">
        <h2 className="title title-sm">Your 90-day timeline</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["30", "Identify and assess", "Isolate your target system, identify the vendor and decision-makers, and run an initial disparate impact assessment. Compile a system brief."],
            ["60", "Engage and propose", "Map local oversight gaps and send formal inquiries. Present your findings with specific, workable changes."],
            ["90", "Scale and embed", "Secure agreement on pilot changes and document the negotiation so community-led oversight becomes permanent."],
          ].map(([d, t, body]) => (
            <li key={d} className="surface p-6">
              <p className="font-serif text-[52px] font-medium leading-none text-ink tabular">
                {d}
                <span className="ml-1.5 font-sans text-[14px] text-sub">days</span>
              </p>
              <p className="mt-5 text-[16px] font-medium">{t}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-sub">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            <Download className="h-4 w-4" /> Download the action plan (PDF)
          </button>
          <a href={`mailto:${CONTACT_EMAIL}?subject=Running%20the%20TruthInTech%20action%20plan`} className="btn btn-secondary">
            Get support from our team <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
