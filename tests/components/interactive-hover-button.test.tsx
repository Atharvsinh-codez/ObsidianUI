import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InteractiveHoverButton } from "@/components/block/interactive-hover-button";

describe("InteractiveHoverButton", () => {
  it("exposes the label once and defaults to a non-submit button", () => {
    const { container } = render(
      <InteractiveHoverButton>Get started</InteractiveHoverButton>,
    );

    const button = screen.getByRole("button", { name: "Get started" });
    expect(button).toHaveAttribute("type", "button");
    expect(container.querySelectorAll("button div")).toHaveLength(0);
    expect(
      container.querySelector('.pointer-events-none[aria-hidden="true"]'),
    ).toHaveTextContent("Get started");
  });

  it("preserves an explicit submit type", () => {
    render(
      <InteractiveHoverButton type="submit">Save changes</InteractiveHoverButton>,
    );

    expect(screen.getByRole("button", { name: "Save changes" })).toHaveAttribute(
      "type",
      "submit",
    );
  });

  it("reveals the hover label on keyboard focus and respects reduced motion", () => {
    const { container } = render(
      <InteractiveHoverButton>Continue</InteractiveHoverButton>,
    );

    const button = screen.getByRole("button", { name: "Continue" });
    expect(button.className).toContain("focus-visible:ring-2");
    expect(container.innerHTML).toContain("group-focus-visible:opacity-100");
    expect(container.innerHTML).toContain("motion-reduce:transition-none");
  });
});
