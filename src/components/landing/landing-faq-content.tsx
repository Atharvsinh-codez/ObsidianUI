import type { ReactNode } from "react";
import Link from "next/link";
import { repositoryUrl } from "@/lib/repository";

export type FaqItem = { id: string; question: string; answer: ReactNode };
export type FaqSection = { id: string; title: string; items: FaqItem[] };

export const faqSections: FaqSection[] = [
  {
    id: "open-source",
    title: "Open Source",
    items: [
      {
        id: "free",
        question: "Is ObsidianUI free and open source?",
        answer: <>Yes, both. You can browse every component, copy its source, and adapt it to your project. All of the code is on <a href={repositoryUrl}>GitHub</a>.</>,
      },
      {
        id: "commercial",
        question: "Can I use ObsidianUI in commercial projects?",
        answer: <>Yes. ObsidianUI uses the MIT license, so keep the copyright and license notice with any copy of the code. Demo images and third-party packages have their own licenses, so check those before you ship them. The <a href={`${repositoryUrl}/blob/main/LICENSE`}>full license</a> is short.</>,
      },
      {
        id: "account",
        question: "Do I need an account or subscription?",
        answer: <>No. You can use the whole library, read the docs, and copy the source without signing up or paying for anything.</>,
      },
      {
        id: "contribute",
        question: "How can I contribute to ObsidianUI?",
        answer: <>Report a bug, suggest a component, or open a pull request on <a href={repositoryUrl}>GitHub</a>. A clear description and a small example make it much easier to review.</>,
      },
    ],
  },
  {
    id: "components",
    title: "Components",
    items: [
      {
        id: "stack",
        question: "What do I need to use the components?",
        answer: <>You need React and Tailwind CSS. Many of the animations use Motion, and a few effects use GSAP, Canvas, or Three.js. Each component page lists exactly what it needs.</>,
      },
      {
        id: "install",
        question: "How do I add a component to my project?",
        answer: <>Pick a <Link href="/components">component</Link>, then run its install command or copy the source files by hand. If you are starting a new project, follow the <Link href="/docs/installation">installation guide</Link> first.</>,
      },
      {
        id: "customize",
        question: "Can I change the colors, layout, and animation?",
        answer: <>Yes. The files are in your project, so you can edit the styles, the content, the props, and the timing of every animation.</>,
      },
      {
        id: "preview",
        question: "Can I preview a component before installing it?",
        answer: <>Yes. The <Link href="/components">components page</Link> shows them running. Open any one of them to try the full preview and read its code.</>,
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    items: [
      {
        id: "bugs",
        question: "Where can I report a bug or request a component?",
        answer: <>Open an <a href={`${repositoryUrl}/issues`}>issue on GitHub</a>. For a bug, include the component name, your browser, your framework version, and the steps that cause it.</>,
      },
      {
        id: "updates",
        question: "How do I update a component I have customized?",
        answer: <>Your copy never changes unless you change it. When a new version comes out, compare it with yours and bring over only the parts you want.</>,
      },
      {
        id: "creator",
        question: "Who is building ObsidianUI?",
        answer: <>Atharv designs and builds ObsidianUI. You can see more of his work at <a href="https://athrix.me">athrix.me</a>, or follow <a href="https://x.com/athrix_codes">@athrix_codes</a> for updates.</>,
      },
    ],
  },
];
