import Link from "next/link";
import { EffectPreview } from "@/components/catalog/effect-preview";
import { ServerOSLogo, SplitShowcase, VercelLogo } from "@/components/block/split-showcase";
import { DiscoverButton } from "@/components/block/discover-button";
import FlipText from "@/components/block/flip-text";
import { componentLinks } from "@/components/site/component-links";
import { ArrowSwap } from "./arrow-swap";
import { LandingSection } from "./landing-section";
import { ShowcaseTile, TileFrame, TileGrid } from "./showcase-tile";
import { WeeklyComponentBadge } from "./weekly-component-badge";

/** The smaller components, ending with the way to everything else. */
export function ComponentLibrary() {
  return (
    <LandingSection
      id="library-title"
      title={`${componentLinks.length} components, and more on the way.`}
      muted="Every one of them is free."
    >
      <TileGrid className="mt-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
        <ShowcaseTile title="Discover Button" revealDelay={0} href="/docs/discover-button" description="A button whose arrow sweeps across the label." stageClassName="h-[200px]">
          <TileFrame className="flex items-center justify-center bg-[#191715]!"><DiscoverButton /></TileFrame>
        </ShowcaseTile>
        <ShowcaseTile title="Draggable Marquee" revealDelay={90} href="/docs/draggable-marquee" description="A loop of images you can grab and throw." stageClassName="h-[200px]">
          <TileFrame><EffectPreview slug="draggable-marquee" compact /></TileFrame>
        </ShowcaseTile>
        <ShowcaseTile title="Text reel" revealDelay={180} href="/docs/text-stream" description="Words that roll past faster as you scroll." stageClassName="h-[200px]">
          <TileFrame><EffectPreview slug="text-stream" compact /></TileFrame>
        </ShowcaseTile>
        <ShowcaseTile title="Split Showcase" revealDelay={0} href="/docs/split-showcase" description="Two logo cards that lean apart when you hover." stageClassName="h-[280px] sm:h-[200px]">
          <TileFrame className="landing-tile-split flex items-center justify-center p-3">
            <SplitShowcase compact items={[
              { id: "vercel", title: <VercelLogo />, tag: "Hosting", href: "/docs/split-showcase", target: "_self", ariaLabel: "Split Showcase, left card" },
              { id: "serveros", title: <ServerOSLogo />, tag: "Infra", href: "/docs/split-showcase", target: "_self", ariaLabel: "Split Showcase, right card" },
            ]} />
          </TileFrame>
        </ShowcaseTile>
        <ShowcaseTile title="Flip Text" revealDelay={90} href="/docs/flip-text" description="Letters that turn over one at a time." stageClassName="h-[200px]">
          <TileFrame className="flex items-center justify-center">
            <FlipText className="text-[2.25rem] font-medium tracking-[-0.04em]">ObsidianUI</FlipText>
          </TileFrame>
        </ShowcaseTile>
        <li className="landing-tile landing-tile-more" data-arrow-swap="">
          <WeeklyComponentBadge />
          <Link href="/components" className="landing-tile-more-link">
            Browse all {componentLinks.length}
            <ArrowSwap />
          </Link>
        </li>
      </TileGrid>
    </LandingSection>
  );
}
