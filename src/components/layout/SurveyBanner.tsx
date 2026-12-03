import { ArrowRight } from "@/components/icons";
import { SURVEY_URL } from "@/content/site";

/** Slim announcement bar above the nav, in the flow so it never covers content. */
export function SurveyBanner() {
  return (
    <div className="relative z-[60] bg-[#19191d] text-white dark:bg-[#0f1218] dark:shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]">
      <a
        href={SURVEY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mx-auto flex min-h-10 max-w-7xl items-center justify-center gap-2 px-5 py-2 text-center text-[13.5px] leading-snug md:px-8"
      >
        <span className="text-white/70">We want to hear your thoughts.</span>
        <span className="inline-flex items-center gap-1 font-medium text-white">
          Take the Global Survey
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
