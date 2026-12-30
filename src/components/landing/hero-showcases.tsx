import { EffectPreview } from "@/components/catalog/effect-preview";
import { ActiveSessionsPreview } from "@/components/catalog/active-sessions-preview";
import { ShowcaseTile, TileFrame, TileGrid } from "./showcase-tile";
import { StatusDemo } from "./status-demo";

/** The three live components directly under the hero. */
export function HeroShowcases() {
  return (
    <section aria-label="Live component showcases" className="landing-intro-showcases px-5 sm:px-9">
      <TileGrid className="mx-auto max-w-[1432px] md:grid-cols-2 xl:grid-cols-3">
        <ShowcaseTile
          title="Active Sessions"
          href="/docs/active-sessions"
          description="Every device signed in to an account. Sign one out and watch its row fold away."
          stageClassName="flex-1"
        >
          <ActiveSessionsPreview compact />
        </ShowcaseTile>
        <ShowcaseTile
          title="v-prism"
          href="/docs/v-prism"
          description="Glass that splits light as you move it. Drag the beam and the colors follow."
          stageClassName="h-[340px] md:h-auto md:min-h-[340px] md:flex-1 md:items-stretch"
        >
          <TileFrame><EffectPreview slug="v-prism" compact /></TileFrame>
        </ShowcaseTile>
        <ShowcaseTile
          title="Status Bars"
          href="/docs/status-bars"
          description="Sixty days of uptime, one bar each. Point at a bar to see what broke and for how long."
          className="md:col-span-2 xl:col-span-1"
          stageClassName="flex-1"
        >
          <div className="landing-tile-card px-5 py-6 sm:px-6 sm:py-7">
            <StatusDemo />
          </div>
        </ShowcaseTile>
      </TileGrid>
    </section>
  );
}
