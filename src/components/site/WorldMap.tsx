import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const countryNames: Record<string, string> = {
  af: "Afghanistan", ax: "Aland Islands", al: "Albania", dz: "Algeria", as: "American Samoa",
  ad: "Andorra", ao: "Angola", ai: "Anguilla", aq: "Antarctica", ag: "Antigua and Barbuda",
  ar: "Argentina", am: "Armenia", aw: "Aruba", au: "Australia", at: "Austria", az: "Azerbaijan",
  bs: "Bahamas", bh: "Bahrain", bd: "Bangladesh", bb: "Barbados", by: "Belarus", be: "Belgium",
  bz: "Belize", bj: "Benin", bm: "Bermuda", bt: "Bhutan", bo: "Bolivia", ba: "Bosnia and Herzegovina",
  bw: "Botswana", bv: "Bouvet Island", br: "Brazil", io: "British Indian Ocean Territory",
  bn: "Brunei Darussalam", bg: "Bulgaria", bf: "Burkina Faso", bi: "Burundi", kh: "Cambodia",
  cm: "Cameroon", ca: "Canada", cv: "Cape Verde", ky: "Cayman Islands", cf: "Central African Republic",
  td: "Chad", cl: "Chile", cn: "China", cx: "Christmas Island", cc: "Cocos (Keeling) Islands",
  co: "Colombia", km: "Comoros", cg: "Congo", cd: "Congo, Democratic Republic", ck: "Cook Islands",
  cr: "Costa Rica", ci: "Cote D'Ivoire", hr: "Croatia", cu: "Cuba", cy: "Cyprus", cz: "Czech Republic",
  dk: "Denmark", dj: "Djibouti", dm: "Dominica", do: "Dominican Republic", ec: "Ecuador", eg: "Egypt",
  sv: "El Salvador", gq: "Equatorial Guinea", er: "Eritrea", ee: "Estonia", et: "Ethiopia",
  fk: "Falkland Islands", fo: "Faroe Islands", fj: "Fiji", fi: "Finland", fr: "France",
  gf: "French Guiana", pf: "French Polynesia", tf: "French Southern Territories", ga: "Gabon",
  gm: "Gambia", ge: "Georgia", de: "Germany", gh: "Ghana", gi: "Gibraltar", gr: "Greece",
  gl: "Greenland", gd: "Grenada", gp: "Guadeloupe", gu: "Guam", gt: "Guatemala", gg: "Guernsey",
  gn: "Guinea", gw: "Guinea-Bissau", gy: "Guyana", ht: "Haiti", hm: "Heard Island and Mcdonald Islands",
  va: "Holy See (Vatican State)", hn: "Honduras", hk: "Hong Kong", hu: "Hungary",
  is: "Iceland", in: "India", id: "Indonesia", ir: "Iran", iq: "Iraq", ie: "Ireland",
  im: "Isle of Man", il: "Israel", it: "Italy", jm: "Jamaica", jp: "Japan", je: "Jersey",
  jo: "Jordan", kz: "Kazakhstan", ke: "Kenya", ki: "Kiribati", kp: "North Korea", kr: "South Korea",
  kw: "Kuwait", kg: "Kyrgyzstan", la: "Laos", lv: "Latvia", lb: "Lebanon", ls: "Lesotho",
  lr: "Liberia", ly: "Libya", li: "Liechtenstein", lt: "Lithuania", lu: "Luxembourg",
  mo: "Macao", mk: "Macedonia", mg: "Madagascar", mw: "Malawi", my: "Malaysia", mv: "Maldives",
  ml: "Mali", mt: "Malta", mh: "Marshall Islands", mq: "Martinique", mr: "Mauritania",
  mu: "Mauritius", yt: "Mayotte", mx: "Mexico", fm: "Micronesia", md: "Moldova", mc: "Monaco",
  mn: "Mongolia", me: "Montenegro", ms: "Montserrat", ma: "Morocco", mz: "Mozambique",
  mm: "Myanmar", na: "Namibia", nr: "Nauru", np: "Nepal", nl: "Netherlands", an: "Netherlands Antilles",
  nc: "New Caledonia", nz: "New Zealand", ni: "Nicaragua", ne: "Niger", ng: "Nigeria",
  nu: "Niue", nf: "Norfolk Island", mp: "Northern Mariana Islands", no: "Norway", om: "Oman",
  pk: "Pakistan", pw: "Palau", ps: "Palestine", pa: "Panama", pg: "Papua New Guinea",
  py: "Paraguay", pe: "Peru", ph: "Philippines", pn: "Pitcairn", pl: "Poland", pt: "Portugal",
  pr: "Puerto Rico", qa: "Qatar", re: "Reunion", ro: "Romania", ru: "Russian Federation",
  rw: "Rwanda", sh: "Saint Helena", kn: "Saint Kitts and Nevis", lc: "Saint Lucia",
  pm: "Saint Pierre and Miquelon", vc: "Saint Vincent", ws: "Samoa",
  sm: "San Marino", st: "Sao Tome and Principe", sa: "Saudi Arabia", sn: "Senegal",
  rs: "Serbia", sc: "Seychelles", sl: "Sierra Leone", sg: "Singapore", sk: "Slovakia",
  si: "Slovenia", sb: "Solomon Islands", so: "Somalia", za: "South Africa", gs: "South Georgia",
  es: "Spain", lk: "Sri Lanka", sd: "Sudan", sr: "Suriname", sj: "Svalbard",
  sz: "Swaziland", se: "Sweden", ch: "Switzerland", sy: "Syria", tw: "Taiwan",
  tj: "Tajikistan", tz: "Tanzania", th: "Thailand", tl: "Timor-Leste", tg: "Togo",
  tk: "Tokelau", to: "Tonga", tt: "Trinidad and Tobago", tn: "Tunisia", tr: "Turkey",
  tm: "Turkmenistan", tc: "Turks and Caicos Islands", tv: "Tuvalu", ug: "Uganda",
  ua: "Ukraine", ae: "United Arab Emirates", gb: "United Kingdom", us: "United States",
  um: "US Minor Outlying Islands", uy: "Uruguay", uz: "Uzbekistan", vu: "Vanuatu",
  ve: "Venezuela", vn: "Viet Nam", vg: "British Virgin Islands", vi: "US Virgin Islands",
  wf: "Wallis and Futuna", eh: "Western Sahara", ye: "Yemen", zm: "Zambia", zw: "Zimbabwe"
};

export const activeLocations: Record<string, { type: string; typeName: string; details: string }> = {
  us: {
    type: "chapter",
    typeName: "Active Chapters & Policy Hubs",
    details: "TruthInTech Hub. Directing national policy frameworks, coordinating local school/university chapters, and organizing AI literacy workshops."
  },
  in: {
    type: "education",
    typeName: "University Chapters & Technical Workshops",
    details: "Mentored 2,000+ students in collaboration with KIET University. Developing hands-on AI auditing seminars and community labs."
  },
  fr: {
    type: "policy",
    typeName: "International Partnerships & Policy Forums",
    details: "UNESCO Learning Planet summit presenter. Advancing youth advocacy in international AI governance and civic trust dialogues."
  },
  be: {
    type: "policy",
    typeName: "European Policy Dialogues",
    details: "Partnership with Europe-based PM4TheWorld network and participation in EU AI Act multi-stakeholder consultations."
  },
  ke: {
    type: "education",
    typeName: "Educational Programs & Chapter Development",
    details: "Educational seminars, digital literacy workshops, and chapters expanding across Nairobi high schools and communities."
  },
  zw: {
    type: "chapter",
    typeName: "Youth Chapters & Robotics Partnerships",
    details: "Collaborating with NextGen Labs and their robotics tech camp in Zimbabwe to advance digital literacy and youth tech participation."
  },
  jm: {
    type: "education",
    typeName: "EthicaAI Fellowship & Caribbean Outreach",
    details: "Partnering with the EthicaAI fellowship to bring AI ethics education and tech governance to Jamaica and the Caribbean."
  }
};

const EUROPE = ["gb", "de", "nl", "it", "es", "ch", "at", "se", "no", "dk", "ie", "pt", "pl"];
const europeInfo = {
  type: "policy",
  typeName: "International Partnerships & Policy Forums",
  details: "Europe hub and PM4TheWorld network partnership. Advancing youth-led AI governance at international forums like UNESCO's Learning Planet.",
};
const ACTIVE = Object.keys(activeLocations);

/** World map of TruthInTech's active countries. Hover (or tap) a country for details. */
export function WorldMap({ selected, onSelect }: { selected: string | null; onSelect: (code: string | null) => void }) {
  const [svg, setSvg] = useState("");
  const [tip, setTip] = useState<{ x: number; y: number; name: string; info?: { typeName: string; details: string } } | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    fetch("/world-map.svg")
      .then((r) => r.text())
      .then((d) => {
        if (!alive) return;
        let clean = d.slice(d.indexOf("<svg"));
        clean = clean.replace(/width="[^"]+"/, 'width="100%"').replace(/height="[^"]+"/, 'height="100%"');
        setSvg(clean);
      })
      .catch(() => alive && setSvg(""));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const root = ref.current?.querySelector("svg");
    if (!root) return;
    root.querySelectorAll(".is-selected").forEach((el) => el.classList.remove("is-selected"));
    if (selected) root.querySelector(selected === "fr" ? "#fr .mainland" : `#${selected}`)?.classList.add("is-selected");
  }, [selected, svg]);

  const lookup = (target: Element) => {
    const el = target.closest("path[id], g[id]");
    if (!el) return null;
    const code = (el.getAttribute("id") || "").toLowerCase();
    if (!countryNames[code]) return null;
    let info = activeLocations[code] ?? (EUROPE.includes(code) ? europeInfo : undefined);
    if (code === "fr" && !(target as Element).classList.contains("mainland")) info = undefined;
    return { code, name: countryNames[code], info };
  };

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const hit = lookup(e.target as Element);
    if (!hit) return setTip(null);
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: e.clientX - r.left, y: e.clientY - r.top, name: hit.name, info: hit.info });
  };

  const activeCss = [...ACTIVE.filter((c) => c !== "fr"), ...EUROPE]
    .map((c) => `#tit-map #${c}, #tit-map #${c} path`)
    .concat(["#tit-map #fr .mainland"])
    .join(",");

  return (
    <div className="relative">
      <style>{`
        #tit-map svg { width: 100%; height: auto; display: block; }
        #tit-map path, #tit-map g { fill: rgb(var(--lav-2) / 0.55); stroke: hsl(var(--background)); stroke-width: 0.6px; transition: fill 150ms ease; }
        #tit-map path:hover { fill: rgb(var(--lav-2)); }
        ${activeCss} { fill: rgb(var(--blue) / 0.55) !important; }
        #tit-map .is-selected, #tit-map .is-selected path { fill: rgb(var(--blue)) !important; }
      `}</style>
      {svg ? (
        <div
          id="tit-map"
          ref={ref}
          role="img"
          aria-label="World map highlighting TruthInTech's active countries: United States, India, France and Europe, Belgium, Kenya, Zimbabwe, and Jamaica"
          onPointerMove={move}
          onPointerLeave={() => setTip(null)}
          onClick={(e) => {
            const hit = lookup(e.target as Element);
            onSelect(hit && activeLocations[hit.code] ? hit.code : null);
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="aspect-[2/1] w-full rounded-xl bg-fg/[0.04]" aria-hidden="true" />
      )}
      {tip && (
        <div
          className="pointer-events-none absolute z-20 w-64 -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-xl bg-popover p-3.5 text-left shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] ring-1 ring-fg/[0.1]"
          style={{ left: tip.x, top: tip.y }}
        >
          <p className={cn("text-[12px] font-medium", tip.info ? "text-blue" : "text-sub")}>
            {tip.info ? tip.info.typeName : "Global network"}
          </p>
          <p className="mt-0.5 text-[14px] font-semibold text-foreground">{tip.name}</p>
          {tip.info && <p className="mt-1 text-[12.5px] leading-snug text-muted-foreground">{tip.info.details}</p>}
        </div>
      )}
    </div>
  );
}
