"use client";
import { r2 } from "@/lib/r2";
import { repositoryUrl } from "@/lib/repository";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { friendLinks } from "@/lib/friend-links";
import { HeroSponsorPill } from "@/components/landing/hero-sponsor-pill";
import "./footer.css";

const columns = [
  {
    title: "Product",
    links: [
      { title: "Components", href: "/components" },
      { title: "Templates", href: "/templates" },
      { title: "Prompts", href: "/prompts" },
      { title: "Documentation", href: "/docs/installation" },
      { title: "Developers", href: "/developers" },
      { title: "Sponsors", href: "/sponsors" },
    ],
  },
  {
    title: "Socials",
    links: [
      { title: "X / Twitter", href: "https://x.com/athrix_codes" },
      { title: "GitHub", href: repositoryUrl },
    ],
  },
  {
    title: "Open Source",
    links: [
      { title: "Source code", href: repositoryUrl },
      { title: "MIT license", href: `${repositoryUrl}/blob/main/LICENSE` },
      { title: "Report an issue", href: `${repositoryUrl}/issues` },
    ],
  },
  {
    title: "Get started",
    links: [
      { title: "Browse components", href: "/components" },
      { title: "Installation", href: "/docs/installation" },
      { title: "CLI", href: "/docs/cli" },
    ],
  },
  {
    title: "Friends",
    links: friendLinks,
  },
  {
    title: "Legal",
    links: [
      { title: "Terms of Service", href: "/terms" },
      { title: "Refund policy", href: "/terms#refunds" },
      { title: "Cancellation", href: "/terms#cancellation" },
      { title: "Privacy", href: "/terms#privacy" },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/docs" || pathname.startsWith("/docs/")) return null;

  return (
    <footer className="landing-typography site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link href="/" className="site-footer-logo" aria-label="ObsidianUI home">
              <Image src={r2("/logo/bg-less.png")} width={28} height={28} alt="" />
              <span>ObsidianUI</span>
            </Link>
            <p className="site-footer-copyright">
              © {new Date().getFullYear()} ObsidianUI. Make every detail count.
            </p>
            <a className="site-footer-credit" href="https://athrix.me" target="_blank" rel="noopener noreferrer">
              Built by Atharv
            </a>
            <HeroSponsorPill className="site-footer-sponsor" />
          </div>

          <nav className="site-footer-columns" aria-label="Footer">
            {columns.map(column => (
              <div className="site-footer-column" key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map(link => {
                    const external = link.href.startsWith("https://");
                    // Partner links keep the referrer so the partner site can see the visit came from here.
                    const friend = column.title === "Friends";
                    return (
                      <li key={link.title}>
                        <Link
                          href={link.href}
                          prefetch={false}
                          target={external ? "_blank" : undefined}
                          rel={friend ? "noopener" : external ? "noopener noreferrer" : undefined}
                        >
                          {link.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer-wordmark" aria-hidden="true">
          ObsidianUI
        </div>
      </div>
    </footer>
  );
}
