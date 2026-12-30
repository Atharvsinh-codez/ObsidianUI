import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading, UnveilWords } from "./section-heading";

/** A titled section on the shared page column. Spacing below the title belongs to the children. */
export function LandingSection({ id, title, muted, unveil = false, className, children }: {
  /** Id for the heading, which also names the section. */
  id: string;
  title: string;
  muted: string;
  /** Brings the title in word by word instead of as one block. */
  unveil?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={cn("landing-section", className)}>
      <Reveal effect={unveil ? "words" : "lift"}>
        <SectionHeading id={id} muted={unveil ? <UnveilWords text={muted} from={title.split(" ").length} /> : muted}>
          {unveil ? <UnveilWords text={title} /> : title}
        </SectionHeading>
      </Reveal>
      {children}
    </section>
  );
}
