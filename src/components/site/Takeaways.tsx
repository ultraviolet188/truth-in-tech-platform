import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "@/components/icons";

export function Takeaways({ items }: { items: { title: string; subtitle: string; takeaways: string[] }[] }) {
  return (
    <Accordion.Root type="multiple" className="border-t border-[rgb(var(--line)/0.08)]">
      {items.map((c) => (
        <Accordion.Item key={c.title} value={c.title} className="border-b border-[rgb(var(--line)/0.08)]">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 min-h-[68px] py-4 text-left">
              <span>
                <span className="block text-[16px] font-medium text-ink">{c.title}</span>
                <span className="mt-0.5 block text-[14px] text-sub">{c.subtitle}</span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <ul className="space-y-2.5 pb-5">
              {c.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-soft">
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-blue" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
