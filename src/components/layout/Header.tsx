import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, ArrowRight } from "@/components/icons";
import { Brand } from "./Brand";
import { ThemeToggle } from "./ThemeToggle";
import { NAV, CONTACT_EMAIL } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Cluely's header is not sticky: it sits over the hero, and once the hero
 * scrolls away a single floating CTA appears in the top-right corner.
 */
export function Header({ tone = "ink" }: { tone?: "ink" | "white" }) {
  const [open, setOpen] = useState(false);
  const [showFloat, setShowFloat] = useState(false);

  useEffect(() => {
    const on = () => setShowFloat(window.scrollY > 560);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const white = tone === "white";

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-50 pt-2.5">
        <div className="container-x flex h-[54px] items-center justify-between">
          <div className="flex items-center gap-10 lg:gap-14">
            <Brand tone={white ? "white" : "ink"} />
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <NavLink
                      to={n.href}
                      className={({ isActive }) =>
                        cn(
                          "inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors",
                          white ? "text-white/90 hover:text-white" : "text-ink-soft/80 hover:text-ink",
                          isActive && (white ? "text-white" : "text-ink"),
                        )
                      }
                    >
                      {n.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle className={white ? "text-white/90 hover:bg-white/15 hover:text-white" : undefined} />
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden", white ? "text-white hover:bg-white/15" : "text-ink hover:bg-lav/60")}
                >
                  <Menu className="h-5 w-5" />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#0b0d12]/30 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="fixed inset-x-3 top-3 z-[61] rounded-[24px] bg-background p-5 shadow-[0_30px_80px_-20px_rgba(20,30,70,0.45)] ring-1 ring-fg/[0.08] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-2"
                >
                  <div className="flex items-center justify-between">
                    <Dialog.Title asChild>
                      <span><Brand /></span>
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button type="button" aria-label="Close menu" className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-lav/60">
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <nav aria-label="Mobile" className="mt-4">
                    <ul className="divide-y divide-fg/[0.07]">
                      {[{ name: "Home", href: "/" }, ...NAV].map((n) => (
                        <li key={n.href}>
                          <NavLink
                            to={n.href}
                            end={n.href === "/"}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) => cn("flex h-14 items-center justify-between text-[20px] font-medium tracking-[-0.5px]", isActive ? "text-ink" : "text-ink-soft/70")}
                          >
                            {n.name}
                            <ArrowRight className="h-4 w-4 opacity-40" />
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </nav>
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Getting%20involved%20with%20TruthInTech`} className="btn btn-primary mt-5 w-full">
                    Get involved
                  </a>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>

      <div className="no-print pointer-events-none fixed right-2.5 top-2.5 z-40 hidden md:block">
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=Getting%20involved%20with%20TruthInTech`}
          data-show={showFloat}
          aria-hidden={!showFloat}
          tabIndex={showFloat ? 0 : -1}
          className="float-cta btn btn-primary pointer-events-auto"
        >
          Get involved
        </a>
      </div>
    </>
  );
}

