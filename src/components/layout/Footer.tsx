import { Link } from "react-router-dom";
import { Linkedin, Mail } from "@/components/icons";
import { Brand } from "./Brand";
import { CONTACT_EMAIL, SURVEY_URL, FOUNDER_LINKEDIN } from "@/content/site";

const cols: { title: string; links: { label: string; to?: string; href?: string }[] }[] = [
  {
    title: "Organization",
    links: [
      { label: "Our impact", to: "/impact" },
      { label: "About & leadership", to: "/about" },
      { label: "Where we work", to: "/about#where" },
    ],
  },
  {
    title: "Framework",
    links: [
      { label: "The TRANSPARENT Standard", to: "/framework" },
      { label: "Action plan", to: "/framework/action" },
      { label: "Adopt the framework", href: `mailto:${CONTACT_EMAIL}?subject=Adopting%20the%20TRANSPARENT%20Standard` },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Email the team", href: `mailto:${CONTACT_EMAIL}` },
      { label: "Global survey", href: SURVEY_URL },
      { label: "Partner with us", href: `mailto:${CONTACT_EMAIL}?subject=Partnership%20with%20TruthInTech` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative pb-5 pt-10" style={{ background: "var(--footer-bg)" }}>
      <div className="container-x">
        <div className="border-t border-[rgb(var(--line)/0.08)] pt-10">
          <div className="grid gap-10 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col items-start">
              <Brand />
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-sub">
                Youth-led AI accountability through education, policy, and global dialogue.
              </p>
              <span className="mt-3 inline-flex items-center rounded-md bg-[rgb(var(--line)/0.04)] px-3 py-1 text-[14px] text-ink-soft ring-1 ring-inset ring-[rgb(var(--line)/0.06)] lg:mt-auto">
                Youth-led 501(c)(3) nonprofit
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-16">
              {cols.map((c) => (
                <div key={c.title}>
                  <h3 className="text-[16px] font-medium tracking-[-0.4px] text-ink">{c.title}</h3>
                  <ul className="mt-5 space-y-3.5">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        {l.to ? (
                          <Link to={l.to} className="text-[16px] tracking-[-0.4px] text-ink-soft/90 transition-colors hover:text-ink">
                            {l.label}
                          </Link>
                        ) : (
                          <a
                            href={l.href}
                            {...(l.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="text-[16px] tracking-[-0.4px] text-ink-soft/90 transition-colors hover:text-ink"
                          >
                            {l.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[rgb(var(--line)/0.08)] pt-5">
            <p className="text-[14px] text-sub">© {new Date().getFullYear()} TruthInTech. All rights reserved.</p>
            <div className="flex items-center gap-3 text-ink">
              <a href={FOUNDER_LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="TruthInTech founder on LinkedIn" className="rounded-md p-1 hover:opacity-70">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email TruthInTech" className="rounded-md p-1 hover:opacity-70">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
