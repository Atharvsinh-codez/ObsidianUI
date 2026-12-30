import { AgentPromptRow } from "@/components/landing/agent-prompt-row";
import GlassSearchBar from "@/components/landing/glass-search-bar";
import { HeroShowcases } from "@/components/landing/hero-showcases";
import { HeroSponsorPill } from "@/components/landing/hero-sponsor-pill";
import { LiquidHighlight } from "@/components/landing/liquid-highlight";
import { RaisedButton } from "@/components/ui/raised-button";
import "./landing-motion.css";

export function HeroSection() {
  return (
    <div className="relative">
      {/* Above the showcases so the search results can open over them. */}
      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-5 pt-10 pb-12 text-center sm:px-9 sm:pt-14 lg:pb-14">
        <div className="landing-intro landing-intro-sponsor">
          <HeroSponsorPill />
        </div>

        <h1 className="landing-intro landing-intro-title landing-title mt-7 text-[clamp(2.75rem,12.5vw,5rem)] leading-[1.02] font-medium tracking-[-0.055em]">
          Design less.{" "}
          <br />
          <span className="landing-title-muted">Ship better.</span>
        </h1>

        <p className="landing-copy landing-intro landing-intro-copy mt-6 max-w-2xl text-lg/7 tracking-[-0.01em] sm:text-[1.375rem]/8">
          Animated React components you can try right here, then copy into your project{" "}
          <LiquidHighlight>and make your own</LiquidHighlight>. Free and MIT licensed.
        </p>

        <div className="landing-intro landing-intro-actions relative z-10 mt-8 w-full max-w-136">
          <div className="hero-actions">
            <RaisedButton asChild color="#000000" size="lg" className="dark:ring-1 dark:ring-white/15">
              <a href="/components">Browse Components</a>
            </RaisedButton>
            <GlassSearchBar />
          </div>
        </div>

        <div className="landing-intro landing-intro-agents mt-7">
          <AgentPromptRow className="justify-center" />
        </div>
      </div>

      <HeroShowcases />
    </div>
  );
}
