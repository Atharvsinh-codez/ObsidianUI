"use client";

import dynamic from "next/dynamic";
import { LandingSection } from "./landing-section";
import { ShowcaseTile, TileFrame, TileGrid } from "./showcase-tile";
import { LazyPreview, ScaledPreview } from "./tile-preview";

const AnalyticsDashboardPreview = dynamic(() => import("@/components/catalog/analytics-dashboard-preview").then(module => module.AnalyticsDashboardPreview));
const DashboardShellPreview = dynamic(() => import("@/components/catalog/dashboard-shell-preview").then(module => module.DashboardShellPreview));
const ParallaxSlider = dynamic(() => import("@/components/block/parallax-slider").then(module => module.ParallaxSlider));

/** The large tiles: whole screens first, then the bigger effects. */
export function FeaturedComponents() {
  return (
    <LandingSection
      id="featured-components-title"
      title="Whole screens and signature effects."
      muted="Drop one in and make it yours."
      unveil
    >
      <TileGrid className="mt-10 sm:mt-14 lg:grid-cols-2">
        <ShowcaseTile
          title="Analytics Dashboard"
          unveil="center"
          revealDelay={0}
          href="/docs/analytics-dashboard"
          description="A full analytics app for engineering teams, with metrics, a review queue, and an assistant beside every pull request."
          builtWith={["React", "Motion"]}
          className="lg:col-span-2"
          stageClassName="h-[300px] sm:h-[420px] lg:h-[560px]"
        >
          <TileFrame>
            <LazyPreview>
              <ScaledPreview width={1240} height={820}><AnalyticsDashboardPreview /></ScaledPreview>
            </LazyPreview>
          </TileFrame>
        </ShowcaseTile>
        <ShowcaseTile
          title="Dashboard Shell"
          unveil="right"
          revealDelay={0}
          href="/docs/dashboard-shell"
          description="A resizable sidebar, sliding tabs, and a table with bulk actions, ready for your own pages."
          builtWith={["Radix UI", "Motion"]}
          stageClassName="h-[300px] sm:h-[380px]"
        >
          <TileFrame>
            <LazyPreview>
              <ScaledPreview width={1000} height={800}><DashboardShellPreview compact /></ScaledPreview>
            </LazyPreview>
          </TileFrame>
        </ShowcaseTile>
        <ShowcaseTile
          title="Parallax Slider"
          unveil="left"
          revealDelay={120}
          href="/docs/parallax-slider"
          description="A strip of images that never ends. Drag it and each photo drifts inside its frame."
          builtWith={["React", "CSS"]}
          stageClassName="h-[300px] sm:h-[380px]"
        >
          <TileFrame>
            <LazyPreview className="flex items-center">
              {/* The wheel stays with the page so scrolling never gets caught here. */}
              <ParallaxSlider scrollOnWheel={false} label="Parallax Slider preview" />
            </LazyPreview>
          </TileFrame>
        </ShowcaseTile>
      </TileGrid>
    </LandingSection>
  );
}
