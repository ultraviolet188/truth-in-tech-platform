import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "@/components/icons";
import { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Mail } from "@/components/icons";
import { CONTACT_EMAIL } from "@/content/site";

/** FAQ: title and a contact card on the left, hairline accordion rows on the right. */
export function Faq({ items, title = "Frequently asked questions" }: { items: { q: string; a: ReactNode }[]; title?: string }) {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(320px,400px)_1fr] lg:gap-20">
        <Reveal className="flex flex-col lg:sticky lg:top-10 lg:self-start">
          <h2 className="title title-sm">{title}</h2>
          <p className="subline mt-4 max-w-[380px]">Everything people ask before they start an audit, join a chapter, or partner with us.</p>
          <div className="card-soft mt-8 hidden p-6 lg:block">
            <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white text-blue shadow-[0_1px_2px_rgba(25,25,29,0.06)] ring-1 ring-[rgb(var(--line)/0.06)] dark:bg-white/10">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mt-4 text-[18px] font-medium tracking-[-0.4px] text-ink">Still have a question?</p>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-sub">Write to us and someone from the team will reply.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-secondary btn-sm mt-5">
              Email the team <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <Accordion.Root type="single" collapsible className="border-t border-[rgb(var(--line)/0.08)]">
            {items.map((item, i) => (
              <Accordion.Item key={i} value={`q${i}`} className="border-b border-[rgb(var(--line)/0.08)]">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-[76px] w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-medium tracking-[-0.3px] text-ink transition-colors hover:text-ink-soft sm:text-[18px]">
                    {item.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lav/70 text-ink transition-colors group-hover:bg-lav dark:bg-white/[0.06]">
                      <ChevronDown className="h-4 w-4 transition-transform duration-300 ease-out group-data-[state=open]:rotate-180" />
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="max-w-2xl pb-6 pr-12 text-[16px] leading-[1.65] text-sub">{item.a}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
          <p className="mt-6 text-[15px] text-sub lg:hidden">
            Still have a question? <a href={`mailto:${CONTACT_EMAIL}`} className="link-accent">Email the team</a>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
