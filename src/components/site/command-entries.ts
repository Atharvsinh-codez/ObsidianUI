import {
  AppWindow, Braces, ChartColumn, Component, FileText, GalleryHorizontal, HeartHandshake, Home, ImageIcon, Images, LayoutGrid, MessageSquareText,
  MonitorSmartphone, MousePointerClick, PanelLeft, Plug, Sparkles, SquareSplitHorizontal, StretchHorizontal, TextQuote, Triangle, Type, Wind,
  type LucideIcon,
} from "lucide-react";
import { componentLinks } from "./component-links";

export type CommandEntry = { name: string; href: string; hint: string; icon: LucideIcon };

export const pageEntries: CommandEntry[] = [
  { name: "Home", href: "/", hint: "Back to the start", icon: Home },
  { name: "Components Overview", href: "/components", hint: "See them all in one grid", icon: LayoutGrid },
  { name: "Documentation", href: "/docs", hint: "Guides and usage", icon: FileText },
  { name: "Templates", href: "/templates", hint: "Whole pages to start from", icon: Sparkles },
  { name: "Prompts", href: "/prompts", hint: "Ready for your coding agent", icon: MessageSquareText },
  { name: "Sponsors", href: "/sponsors", hint: "Who keeps it free", icon: HeartHandshake },
];

export const setupEntries: CommandEntry[] = [
  { name: "Install Next.js", href: "/docs/installation", hint: "Start a new project", icon: AppWindow },
  { name: "Install Tailwind CSS", href: "/docs/install-tailwind", hint: "Set up styling", icon: Wind },
  { name: "Add utilities", href: "/docs/add-utilities", hint: "The shared helper functions", icon: Braces },
  { name: "CLI", href: "/docs/cli", hint: "Command line and MCP server", icon: Plug },
];

const details: Record<string, Pick<CommandEntry, "hint" | "icon">> = {
  "active-sessions": { hint: "Signed-in devices list", icon: MonitorSmartphone },
  "analytics-dashboard": { hint: "Full engineering analytics app", icon: ChartColumn },
  "art-gallery": { hint: "Lensed photo grid you can drag", icon: Images },
  "dashboard-shell": { hint: "App layout with a resizable sidebar", icon: PanelLeft },
  "discover-button": { hint: "Arrow button that expands on hover", icon: MousePointerClick },
  "draggable-marquee": { hint: "Looping images with drag momentum", icon: StretchHorizontal },
  "flip-text": { hint: "Letters that flip on hover", icon: Type },
  "hover-img": { hint: "Image preview that follows the mouse", icon: ImageIcon },
  "parallax-slider": { hint: "Endless image strip with depth", icon: GalleryHorizontal },
  "split-showcase": { hint: "Two partner cards side by side", icon: SquareSplitHorizontal },
  "status-bars": { hint: "Daily service uptime strip", icon: ChartColumn },
  "text-stream": { hint: "Text that moves with your scroll", icon: TextQuote },
  "v-prism": { hint: "Glass prism that splits light", icon: Triangle },
};

export const componentEntries: CommandEntry[] = componentLinks.map(link => ({
  ...link,
  ...(details[link.href.replace("/docs/", "")] ?? { hint: "Component", icon: Component }),
}));

const isSubsequence = (letters: string, text: string) => {
  let found = 0;
  for (const letter of text) if (letter === letters[found]) found++;
  return found === letters.length;
};

function scoreWord(word: string, name: string, hint: string) {
  if (name.startsWith(word)) return 1;
  if (name.split(/[\s-]+/).some(part => part.startsWith(word))) return 0.8;
  if (name.includes(word)) return 0.6;
  if (hint.split(/[\s-]+/).some(part => part.startsWith(word))) return 0.4;
  // Forgives a dropped letter, as in "dashbord". Shorter fragments would match almost everything.
  return word.length > 3 && isSubsequence(word, name.replaceAll(" ", "")) ? 0.2 : 0;
}

/** Ranks names above descriptions. Every typed word has to match something. */
export function scoreCommand(_value: string, search: string, [name = "", hint = ""]: string[] = []) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return 1;
  return Math.min(...words.map(word => scoreWord(word, name.toLowerCase(), hint.toLowerCase())));
}

const RECENT_KEY = "obsidianui-recent-searches";
const RECENT_LIMIT = 3;

/** Components opened from search lately, newest first. Empty when storage is blocked. */
export function readRecent(): CommandEntry[] {
  try {
    const hrefs: unknown = JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]");
    if (!Array.isArray(hrefs)) return [];
    return hrefs.flatMap(href => componentEntries.find(entry => entry.href === href) ?? []).slice(0, RECENT_LIMIT);
  } catch {
    return [];
  }
}

export function rememberRecent(href: string) {
  if (!componentEntries.some(entry => entry.href === href)) return;
  try {
    const hrefs = [href, ...readRecent().map(entry => entry.href).filter(recent => recent !== href)];
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(hrefs.slice(0, RECENT_LIMIT)));
  } catch {
    // Search still works without a history.
  }
}
