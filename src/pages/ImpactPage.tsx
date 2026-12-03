import { ArrowUpRight, Check, Place, Play } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { Layout } from "@/components/layout/Layout";
import { InlinePhoto, PageHero } from "@/components/site/Section";
import { Gallery, Photo } from "@/components/site/Gallery";
import { Takeaways } from "@/components/site/Takeaways";
import { CtaBand } from "@/components/site/CtaBand";
import { ungaConferences, unStiConferences } from "@/content/impact";

import unStiGroup from "@/assets/un_sti_group.png";
import unStiPortrait from "@/assets/un_sti_portrait.png";
import unStiHall from "@/assets/un_sti_hall.jpg";
import unStiBannerPose from "@/assets/un_sti_banner_pose.png";
import unStiMeeting from "@/assets/un_sti_meeting.png";
import ungaSummit from "@/assets/unga-summit.jpg";
import ungaGroup from "@/assets/unga-group.png";
import ungaPerson from "@/assets/unga-person.png";
import ungaPanel from "@/assets/unga-panel.jpg";
import kietInauguration from "@/assets/kiet-inauguration.png";
import kietVeritas from "@/assets/kiet-veritas.png";
import kietVirtual from "@/assets/kiet-virtual.png";
import kietAudience from "@/assets/kiet-audience.png";
import ethicai from "@/assets/ethicai-banner.png";
import pm4 from "@/assets/pm4theworld-logo.png";
import lpBanner from "@/assets/lp-color.png";
import geo from "@/assets/geo-envirocast.png";

const unSti: Photo[] = [
  { src: unStiGroup, alt: "TruthInTech delegation at the UN STI Forum 2026", pos: "object-[50%_40%]" },
  { src: unStiHall, alt: "Plenary session at the UN STI Forum" },
  { src: unStiPortrait, alt: "Long Nguyen in the UN STI Forum assembly hall", pos: "object-top" },
  { src: unStiBannerPose, alt: "Long Nguyen at the UN STI Forum banner", pos: "object-top" },
  { src: unStiMeeting, alt: "Multilateral meeting at the UN STI Forum" },
];

const unga: Photo[] = [
  { src: ungaGroup, alt: "Youth delegates with the Sustainable Development Goals during UNGA80 week" },
  { src: ungaPerson, alt: "Long Nguyen at Foreign Policy's Future of AI & Tech event during UNGA80 week", pos: "object-top" },
  { src: ungaPanel, alt: "Panel discussion during UNGA80 week" },
  { src: ungaSummit, alt: "TruthInTech at Deloitte's Horizons Climate Week 2025 in New York" },
];

const kiet: Photo[] = [
  { src: kietAudience, alt: "Students at TruthInTech's session at KIET University" },
  { src: kietInauguration, alt: "Inauguration ceremony of the Off-Grid Hackathon at KIET" },
  { src: kietVeritas, alt: "Students presenting at the Off-Grid Hackathon" },
  { src: kietVirtual, alt: "Virtual mentorship session with hackathon teams" },
];

const more = [
  {
    img: ethicai,
    fit: "object-contain bg-white",
    title: "EthicaAI Caribbean Fellowship",
    body: "Featured guest speaker and mentor for the fellowship. We guided fellows' proposals on AI literacy for children in Jamaica, AI tools for local farmers, and grassroots policy that is clear and practical for legislators.",
    links: [{ label: "Watch recording", href: "https://drive.google.com/file/d/1FqFKphFzYtAYef9hQztbMKqJkFMMMcYQ/view?usp=sharing", video: true }],
  },
  {
    img: pm4,
    fit: "object-contain bg-white p-6",
    title: "PM4TheWorld International Webinar",
    body: "A webinar with business and project management leaders across Europe on youth leadership in AI, engineering transparent and accountable systems, and building technology societies can trust.",
    links: [
      { label: "Read article", href: "https://www.pm4the.world/post/youth-ai-and-the-responsibility-to-build-technology-we-can-trust" },
      { label: "Watch recording", href: "https://www.pm4the.world/previousevents", video: true },
    ],
  },
  {
    img: lpBanner,
    fit: "object-contain bg-[#080808]",
    title: "UNESCO Learning Planet",
    body: "“Tracking the Times: Trust, Technology, and Transparency in Tech.” We led a workshop on how youth can audit AI systems for bias and truthfulness in an era of misinformation.",
    links: [
      { label: "Event details", href: "https://www.learning-planet.org/event/truthintech-presents-tracking-the-times-trust-technology-and-transparency-in-tech/" },
      { label: "Watch recording", href: "https://drive.google.com/file/d/1tQAIGxJ6KrVE7EoQLaVZ43Bfo6ccaj9_/view?usp=sharing", video: true },
    ],
  },
  {
    img: geo,
    fit: "object-cover",
    title: "EnviroCast GEO Conference",
    body: "Collaborating on data visualization for environmental governance: a case study in how transparent data can drive policy action.",
    links: [
      { label: "Visit platform", href: "https://geo.envirocast.org/" },
      { label: "Watch talk", href: "https://www.youtube.com/watch?v=zr6opJdX8Wk&t=507s", video: true },
    ],
  },
];

function Feature({
  place,
  title,
  body,
  photos,
  children,
}: {
  place: string;
  title: string;
  body: string;
  photos: Photo[];
  children?: React.ReactNode;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
        <div className="lg:pt-6">
          <Reveal>
            <p className="inline-flex items-center gap-1.5 text-[14px] text-sub">
              <Place className="h-3.5 w-3.5" aria-hidden="true" /> {place}
            </p>
            <h2 className="title title-sm mt-3">{title}</h2>
            <p className="subline mt-4">{body}</p>
          </Reveal>
          {children && <Reveal className="mt-10 hidden lg:block">{children}</Reveal>}
        </div>
        <div className="lg:self-start lg:sticky lg:top-10">
          <Reveal y={40} className="card-lav p-3 sm:p-4">
            <Gallery photos={photos} className="sm:h-[460px]" />
          </Reveal>
        </div>
        {children && <Reveal className="lg:hidden">{children}</Reveal>}
      </div>
    </section>
  );
}

function Rule() {
  return <div className="rule" aria-hidden="true" />;
}

export default function ImpactPage() {
  return (
    <Layout>
      <PageHero
        title={
          <>
            From the <InlinePhoto src={unStiHall} alt="" /> UN to the classroom
          </>
        }
        sub="We bring youth perspectives into the places where AI governance is decided, from United Nations assembly halls to university lecture rooms."
      />

      <div className="container-x">
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {[
            ["6,000+", "People reached", "through events, webinars, and school programs"],
            ["20+", "Countries", "with chapters, fellowships, or programs"],
            ["3", "UN forums", "UNGA80, the STI Forum, and UNESCO Learning Planet"],
          ].map(([v, t, l], i) => (
            <Reveal key={t} y={30} delay={i * 80} className="frosted flex flex-col p-6 sm:p-7">
              <dt className="text-[15px] font-medium text-ink">{t}</dt>
              <dd className="mt-6 text-[48px] font-medium leading-none tracking-[-1.8px] text-ink tabular sm:text-[56px]">{v}</dd>
              <dd className="mt-3 text-[15px] leading-relaxed text-sub">{l}</dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <div className="container-x">
        <Feature
          place="United Nations · New York · 2026"
          title="UN Science, Technology & Innovation Forum"
          body="High-level multilateral discussions on AI governance, digital infrastructure, water security, and the SDGs, keeping public trust, transparency, and accountability central to emerging tech."
          photos={unSti}
        >
          <h3 className="mb-3 text-[18px] font-medium tracking-[-0.3px] text-ink">What we took away</h3>
          <Takeaways items={unStiConferences} />
        </Feature>
      </div>
      <Rule />
      <div className="container-x">
        <Feature
          place="UN General Assembly · New York"
          title="UNGA80 Assembly Week"
          body="Dialogues bridging youth advocacy, AI governance, and global sustainability, from Columbia and the UN SDSN to Cornell and Deloitte's Climate Week."
          photos={unga}
        >
          <h3 className="mb-3 text-[18px] font-medium tracking-[-0.3px] text-ink">Key interventions and takeaways</h3>
          <Takeaways items={ungaConferences} />
        </Feature>
      </div>
      <Rule />
      <div className="container-x">
        <Feature
          place="KIET Deemed To Be University · India"
          title="Off-Grid Hackathon"
          body="Mentorship and technical workshops for university students across technical and interdisciplinary tracks, and one of our first institutional partnerships in India."
          photos={kiet}
        >
          <ul className="grid gap-x-8 gap-y-4 border-t border-[rgb(var(--line)/0.08)] pt-6 sm:grid-cols-2">
            {[
              "Engaged 2,000+ university students across multiple disciplines",
              "Delivered mentorship and technical workshops on responsible technology development",
              "Helped participants weigh the real-world implications of their projects beyond functionality",
              "Expanded our global outreach with an institutional partnership in India",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                <Check className="mt-[3px] h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </Feature>
      </div>
      <Rule />

      <section className="container-x py-16 md:py-24">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="title">More engagements</h2>
          <p className="subline mt-3 max-w-[520px]">Fellowships, webinars, and partner platforms across four continents.</p>
        </Reveal>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-16 lg:gap-x-8">
          {more.map((m, i) => (
            <Reveal key={m.title} y={40} delay={(i % 2) * 90} as="article" className="flex flex-col">
              <div className="card-lav p-[18px] xl:p-[22px]">
                <div className="inner-sheet overflow-hidden p-1.5">
                  <div className="aspect-[16/9] overflow-hidden rounded-[8px]">
                    <img src={m.img} alt={m.title} loading="lazy" className={"h-full w-full " + m.fit} />
                  </div>
                </div>
              </div>
              <p className="caption mt-6">
                <b>{m.title}.</b> {m.body}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {m.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1.5 text-[15px]">
                    {l.video ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    {l.label}
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Want TruthInTech at your next forum or classroom?" sub="Invite us to speak, mentor, or partner." />
    </Layout>
  );
}
