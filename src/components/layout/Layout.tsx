import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SurveyBanner } from "./SurveyBanner";

export function Layout({ children, headerTone = "ink" }: { children: ReactNode; headerTone?: "ink" | "white" }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <SurveyBanner />
      <div className="relative flex flex-1 flex-col">
        <Header tone={headerTone} />
        <main id="main" className="relative flex-1">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
