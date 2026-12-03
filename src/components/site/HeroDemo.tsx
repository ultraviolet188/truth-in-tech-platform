import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Act, Battery, Globe, Mail, Mic, Place, Scales, Send, Video, Wifi, Write } from "@/components/icons";
import longPortrait from "@/assets/founder-headshot.png";
import veeraPortrait from "@/assets/veera-gurusamy.jpg";

/*
  The hero "desktop": a TruthInTech chapter call between the founder and the
  legislative director, with the call's chat open beside them. The chat carries
  the message: a member asks how to audit the AI their school uses, and the
  answer is the first steps of the published action plan. The step chips link
  to those steps, and the composer is live: naming a system opens the action
  plan with that system already filled in.
*/

const QUESTION = "How do we audit the AI our school uses?";
const ANSWER =
  "Pick one real system. Map who it decides for, test it against the 11 TRANSPARENT principles, then send a formal letter asking for its impact assessment.";

const STEPS = [
  { icon: Place, label: "Map the system", hash: "#step-1" },
  { icon: Scales, label: "Assess impact", hash: "#step-2" },
  { icon: Write, label: "Draft the letter", hash: "#step-5" },
];

function useTypedWords(text: string, startMs: number, perWordMs = 45) {
  const words = text.split(" ");
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(reduce ? words.length : 0);
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let t: number | undefined;
    const start = window.setTimeout(function step() {
      i += 1;
      setN(i);
      if (i < words.length) t = window.setTimeout(step, perWordMs);
    }, startMs);
    return () => {
      window.clearTimeout(start);
      if (t) window.clearTimeout(t);
    };
  }, [reduce, startMs, perWordMs, words.length]);
  return { shown: words.slice(0, n).join(" "), done: n >= words.length };
}

function Tile({ src, name, role, pos }: { src: string; name: string; role: string; pos?: string }) {
  return (
    <figure className="relative h-full min-w-0 flex-1 overflow-hidden rounded-[10px] bg-[#1c1d22]">
      <img src={src} alt={`${name}, ${role}`} className={"h-full w-full object-cover " + (pos ?? "")} />
      <figcaption className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
        <Mic className="h-3 w-3" />
        {name}
      </figcaption>
    </figure>
  );
}

function DockIcon({ children, tone }: { children: React.ReactNode; tone: string }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-[11px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_6px_rgba(0,0,0,0.25)]" style={{ background: tone }}>
      {children}
    </span>
  );
}

export function HeroDemo() {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const { shown, done } = useTypedWords(ANSWER, 3300);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    navigate(v ? `/framework/action?system=${encodeURIComponent(v)}#step-1` : "/framework/action#step-1");
  };

  return (
    <div className="hero-window relative h-[560px] w-full max-w-6xl rounded-[13px] sm:h-[600px] lg:aspect-[1.7] lg:h-auto">
      <div aria-hidden="true" className="hero-wallpaper absolute inset-0 rounded-[13px] opacity-90 blur-xl" />
      <div className="hero-wallpaper absolute inset-0 overflow-hidden rounded-[13px]">
        {/* menu bar */}
        <div className="hero-chrome absolute inset-x-0 top-0 hidden h-7 items-center justify-between bg-black/10 px-3 pb-1 pt-2 text-white lg:flex" aria-hidden="true">
          <span className="brand-mark h-4 w-[13px]" />
          <span className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            <Battery className="h-4 w-4" />
          </span>
        </div>

        {/* call window */}
        <div className="hero-inner absolute inset-2.5 flex flex-col overflow-hidden rounded-[12px] bg-[#111216] shadow-[0_30px_60px_-20px_rgba(10,10,30,0.6)] ring-1 ring-white/10 sm:inset-4 lg:inset-auto lg:left-[6%] lg:top-[8.5%] lg:h-[78%] lg:w-[88%]">
          <div className="flex h-8 shrink-0 items-center gap-1.5 px-3" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 truncate text-[11px] text-white/45">TruthInTech chapter call</span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            {/* speakers */}
            <div className="flex shrink-0 flex-col lg:min-w-0 lg:flex-1">
              <div className="flex h-[150px] gap-2 px-2.5 sm:h-[190px] lg:h-auto lg:min-h-0 lg:flex-1">
                <Tile src={longPortrait} name="Long Nguyen" role="founder and director of TruthInTech" pos="object-[50%_20%]" />
                <Tile src={veeraPortrait} name="Veera Gurusamy" role="legislative director of TruthInTech" pos="object-[50%_30%]" />
              </div>
              <div className="hidden h-12 shrink-0 items-center justify-between px-4 text-white/60 lg:flex" aria-hidden="true">
                <span className="flex gap-4">
                  <Mic className="h-4 w-4" />
                  <Video className="h-4 w-4" />
                </span>
                <span className="rounded-md bg-[#e5484d] px-3 py-1 text-[11px] font-medium text-white">Leave</span>
              </div>
            </div>

            {/* chat */}
            <div className="hero-chat mt-2.5 flex min-h-0 flex-1 flex-col border-t border-white/10 lg:mt-0 lg:w-[38%] lg:max-w-[400px] lg:flex-none lg:border-l lg:border-t-0">
              <p className="flex h-10 shrink-0 items-center justify-between px-4 text-[12px] text-white/55">
                <span className="font-medium text-white/85">Chat</span>
                <span>Everyone</span>
              </p>
              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-4 pb-3">
                <div>
                  <p className="text-[11px] text-white/45">A chapter member</p>
                  <p className="mt-1 w-fit max-w-full rounded-[12px] rounded-tl-[4px] bg-white/[0.08] px-3 py-2 text-[13px] text-white">{QUESTION}</p>
                </div>
                <div className="flex gap-2.5">
                  <img src={longPortrait} alt="" className="mt-0.5 h-7 w-7 shrink-0 rounded-full object-cover object-[50%_20%]" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-white/45">Long Nguyen</p>
                    <p className="mt-1 min-h-[63px] rounded-[12px] rounded-tl-[4px] bg-[linear-gradient(180deg,#2563eb,#1d4ed8)] px-3 py-2 text-[13px] leading-[1.55] text-white">
                      <span className="sr-only">{ANSWER}</span>
                      <span aria-hidden="true">
                        {shown}
                        {!done && <span className="ml-px inline-block h-3 w-px translate-y-0.5 bg-white/80" />}
                      </span>
                    </p>
                    <nav aria-label="Action plan steps" className="mt-2 flex flex-wrap gap-1.5">
                      {STEPS.map((s) => (
                        <Link
                          key={s.label}
                          to={`/framework/action${s.hash}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 py-1 text-[12px] text-white/85 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[0.12] hover:text-white"
                        >
                          <s.icon className="h-3.5 w-3.5 text-white/60" />
                          {s.label}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>

              <form onSubmit={submit} className="shrink-0 p-3 pt-0">
                <label htmlFor="hero-system" className="sr-only">Name an AI system near you to start an audit</label>
                <div className="flex items-center gap-2 rounded-[12px] bg-white/[0.05] p-1 pl-3 ring-1 ring-inset ring-white/10 focus-within:ring-white/30">
                  <input
                    id="hero-system"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    autoComplete="off"
                    maxLength={120}
                    placeholder="Name an AI system near you"
                    className="min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    aria-label="Start an audit in the action plan"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[radial-gradient(114.65%_114.65%_at_9.73%_17.27%,#1e82e0_0%,#1c38ea_100%)] text-white transition-transform active:scale-95"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* dock */}
        <div className="hero-chrome absolute inset-x-0 bottom-2 hidden items-center justify-center lg:flex" aria-hidden="true">
          <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/10 p-1 backdrop-blur-lg">
            <DockIcon tone="linear-gradient(180deg,#5aa7ff,#1f6fe5)"><Globe className="h-5 w-5" /></DockIcon>
            <DockIcon tone="linear-gradient(180deg,#f7f7f8,#d9dbe2)"><Act className="h-5 w-5 text-[#3a3d46]" /></DockIcon>
            <DockIcon tone="linear-gradient(180deg,#3d8bff,#2259e0)"><Video className="h-5 w-5" /></DockIcon>
            <DockIcon tone="linear-gradient(180deg,#6cc3ff,#2b8ff0)"><Mail className="h-5 w-5" /></DockIcon>
            <DockIcon tone="linear-gradient(180deg,#26272d,#0f1014)"><span className="brand-mark h-6 w-5" /></DockIcon>
          </div>
        </div>
      </div>
    </div>
  );
}
