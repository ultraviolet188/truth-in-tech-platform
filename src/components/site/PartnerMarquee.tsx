import { ArrowUpRight } from "@/components/icons";
import sdsn from "@/assets/partners/sdsn.svg";
import learningPlanet from "@/assets/partners/learning-planet.png";
import pm4 from "@/assets/partners/pm4theworld.png";
import kiet from "@/assets/partners/kiet.png";
import ethica from "@/assets/partners/ethicaai.png";
import nextgen from "@/assets/partners/nextgen.png";
import envirocast from "@/assets/partners/envirocast.svg";

/* Logos come from each partner's own website. NextGen Zimbabwe has no public site we could verify, so it is not a link. */
const PARTNERS: { name: string; logo: string; href?: string; fill?: boolean }[] = [
  { name: "UN SDSN", logo: sdsn, href: "https://www.unsdsn.org" },
  { name: "UNESCO Learning Planet", logo: learningPlanet, href: "https://www.learning-planet.org", fill: true },
  { name: "PM4TheWorld", logo: pm4, href: "https://www.pm4the.world", fill: true },
  { name: "KIET University", logo: kiet, href: "https://www.kiet.edu" },
  { name: "EthicaAI Caribbean", logo: ethica, href: "https://www.ethicaaicaribbean.com" },
  { name: "NextGen Zimbabwe", logo: nextgen, fill: true },
  { name: "EnviroCast", logo: envirocast, href: "https://geo.envirocast.org", fill: true },
];

function Item({ p, hidden }: { p: (typeof PARTNERS)[number]; hidden?: boolean }) {
  const body = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-white ring-1 ring-inset ring-[rgb(var(--line)/0.08)]">
        <img src={p.logo} alt="" className={p.fill ? "h-full w-full object-cover" : "h-[78%] w-[78%] object-contain"} />
      </span>
      <span className="whitespace-nowrap text-[16px] font-medium tracking-[-0.3px]">{p.name}</span>
      {p.href && <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60" />}
    </>
  );
  const cls = "group flex items-center gap-3 rounded-[14px] py-2 pl-2 pr-3 text-ink-soft transition-colors";
  return (
    <li aria-hidden={hidden || undefined} className="shrink-0 pr-6">
      {p.href ? (
        <a href={p.href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className={cls + " hover:bg-lav/60 hover:text-ink"}>
          {body}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <span className={cls}>{body}</span>
      )}
    </li>
  );
}

/** A slow, continuous strip of partner logos. Pauses on hover or keyboard focus; static for reduced motion. */
export function PartnerMarquee() {
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul className="marquee-track flex w-max">
        {PARTNERS.map((p) => <Item key={p.name} p={p} />)}
        {PARTNERS.map((p) => <Item key={p.name + "-2"} p={p} hidden />)}
      </ul>
    </div>
  );
}
