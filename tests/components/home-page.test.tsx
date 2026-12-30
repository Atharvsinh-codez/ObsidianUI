import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/catalog/effect-preview", () => ({
  EffectPreview: ({ slug }: { slug: string }) => <div data-testid={`effect-${slug}`} />,
}));


import { componentLinks } from "@/components/site/component-links";
import HomePage from "@/components/pages/home-page";

describe("home page", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
    vi.stubGlobal("ResizeObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
  });

  it("opens with the tagline and three live showcases", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: "Design less. Ship better." })).toBeInTheDocument();
    const showcases = screen.getByRole("region", { name: "Live component showcases" });
    expect([...showcases.querySelectorAll(".landing-tile-link")].map(link => link.textContent))
      .toEqual(["Active Sessions", "v-prism", "Status Bars"]);
    expect(within(showcases).getByTestId("effect-v-prism")).toBeInTheDocument();
    expect(within(showcases).getByRole("button", { name: /Sign out other sessions/ })).toBeInTheDocument();
  });

  it("links each featured component once from a tile, and counts the whole library", () => {
    const { container } = render(<HomePage />);
    const hrefs = [...container.querySelectorAll(".landing-tile-link")].map(link => link.getAttribute("href"));
    expect(hrefs.toSorted()).toEqual(componentLinks.map(link => link.href).filter(href => !["/docs/art-gallery", "/docs/hover-img"].includes(href)).toSorted());
    expect(screen.getByRole("region", { name: new RegExp(`^${componentLinks.length} components`) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: `Browse all ${componentLinks.length}` })).toHaveAttribute("href", "/components");
  });

  it("keeps live previews outside their docs links", () => {
    const { container } = render(<HomePage />);
    for (const stage of container.querySelectorAll(".landing-tile-stage")) {
      expect(stage.closest("a")).toBeNull();
      expect(stage.querySelector(".landing-tile-link")).toBeNull();
    }
  });

  it("orders the sections from showcases to the closing call to action", () => {
    render(<HomePage />);
    const names = screen.getAllByRole("region").filter(region => !region.closest(".landing-tile")).map(region =>
      region.getAttribute("aria-label") ?? document.getElementById(region.getAttribute("aria-labelledby")!)!.textContent);
    expect(names).toEqual([
      "Live component showcases",
      "Whole screens and signature effects. Drop one in and make it yours.",
      `${componentLinks.length} components, and more on the way. Every one of them is free.`,
      "The code is yours. Change anything you like.",
      "Platform Sponsors",
      "Good questions. Clear answers.",
      "Make your next page the good one.",
    ]);
  });

  it("copies the agent prompt and the install command", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    render(<HomePage />);
    await user.click(screen.getAllByRole("button", { name: "Copy prompt" })[0]);
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("https://www.obsidianui.dev/agent-instructions.md"));
    await user.click(screen.getByRole("button", { name: "Copy install command" }));
    expect(writeText).toHaveBeenLastCalledWith('npx shadcn@latest add "https://www.obsidianui.dev/r/active-sessions.json"');
  });

  it("shows the command and files for the component you pick", async () => {
    const user = userEvent.setup();
    render(<HomePage />);
    const section = screen.getByRole("region", { name: /^The code is yours/ });
    await user.click(within(section).getByRole("button", { name: "Flip Text" }));
    expect(within(section).getByRole("button", { name: "Flip Text" })).toHaveAttribute("aria-pressed", "true");
    expect(section).toHaveTextContent("https://www.obsidianui.dev/r/flip-text.json");
    expect(within(section).queryByText(/active-sessions/)).not.toBeInTheDocument();
  });

  it.each(["Active Sessions", "Status Bars", "Flip Text"])("lists exactly the files %s installs", async name => {
    const user = userEvent.setup();
    render(<HomePage />);
    const section = screen.getByRole("region", { name: /^The code is yours/ });
    await user.click(within(section).getByRole("button", { name }));
    const slug = name.toLowerCase().replaceAll(" ", "-");
    const registry = JSON.parse(readFileSync(`public/r/${slug}.json`, "utf8")) as { files: { path: string }[] };
    const listed = [...section.querySelectorAll(".install-demo-files li")].map(item => item.textContent);
    expect(listed.toSorted()).toEqual(registry.files.map(file => file.path).toSorted());
  });
});
