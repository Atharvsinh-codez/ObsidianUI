import type { ReactNode } from "react";
import Link from "next/link";
import { ServerOSLogo, VercelLogo } from "@/components/block/split-showcase";
import { diamondSponsor } from "@/lib/sponsors";
import "./platform-sponsors.css";

const platformSponsors: PlatformSponsor[] = [
  {
    name: "Vercel",
    role: "Hosting Sponsor",
    href: "http://vercel.com?utm_source=obsidianui.dev&utm_medium=web&utm_campaign=obsidianui-sponsor",
    rel: "noreferrer",
    logo: <VercelLogo className="max-w-none text-black sm:max-w-none dark:text-white" />,
  },
  {
    name: diamondSponsor.name,
    role: "Infra Sponsor",
    href: diamondSponsor.href,
    rel: "noopener",
    logo: <ServerOSLogo />,
  },
];

type PlatformSponsor = { name: string; role: string; href: string; rel: string; logo: ReactNode };

export function PlatformSponsors() {
  return (
    <section className="landing-platform-sponsors" aria-labelledby="platform-sponsors-title">
      <div className="landing-platform-sponsors-inner">
        <div className="landing-diamond-sponsor">
          <h2 className="landing-platform-sponsor-title">Diamond Sponsor</h2>
          <a
            className="landing-diamond-sponsor-card"
            href={diamondSponsor.href}
            target="_blank"
            rel="noopener"
            aria-label={`${diamondSponsor.name}, Diamond sponsor`}
          >
            <ServerOSLogo className="landing-diamond-sponsor-logo" />
            <span>{diamondSponsor.tagline}</span>
          </a>
        </div>

        <div className="landing-platform-sponsor-header">
          <h2 id="platform-sponsors-title" className="landing-platform-sponsor-title">
            Platform Sponsors
          </h2>
          <span className="sr-only">Platform Partners - Vercel [ Hosting Sponsor ] & ServerOS [ Infra Sponsor ]</span>
          <p className="landing-platform-sponsor-desc">
            Products that back ObsidianUI through their open-source programs.
          </p>
        </div>

        <div className="landing-platform-sponsor-grid">
          {platformSponsors.map(sponsor => <PlatformSponsorCard key={sponsor.name} {...sponsor} />)}
        </div>

        <div className="landing-platform-sponsor-action">
          <Link
            href="/sponsors"
            className="font-runde text-sm font-semibold text-muted-foreground underline underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground"
          >
            Become a sponsor →
          </Link>
        </div>
      </div>
    </section>
  );
}

function PlatformSponsorCard({ name, role, href, rel, logo }: PlatformSponsor) {
  return (
    <div className="landing-platform-sponsor-slot">
      <a className="landing-platform-sponsor-card" href={href} target="_blank" rel={rel} aria-label={`${name} — ${role}`}>
        {logo}
        <span>{role}</span>
      </a>
    </div>
  );
}
