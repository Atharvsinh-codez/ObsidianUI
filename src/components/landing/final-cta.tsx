import Image from "next/image";
import { DiscoverButton } from "@/components/block/discover-button";
import { r2 } from "@/lib/r2";
import { Reveal } from "./reveal";
import "./final-cta.css";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="landing-final-section landing-section">
      <Reveal className="landing-final">
        <Image src={r2("/logo/bg-less.png")} alt="" width={64} height={64} />
        <div>
          <h2 id="final-cta-title" className="landing-final-title">Make your next page the good one.</h2>
          <p className="landing-final-copy">Pick a component, copy the code, and change whatever you like.</p>
        </div>
        <DiscoverButton href="/components" />
      </Reveal>
    </section>
  );
}
