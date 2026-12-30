import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PreviewBoundary } from "@/components/site/preview-boundary";
import { isMissingChunk, reloadForMissingChunk } from "@/lib/missing-chunk";

const chunkError = () => Object.assign(new Error("Failed to load chunk /_next/static/chunks/a.js from module 1"), { name: "ChunkLoadError" });

function Broken(): never {
  throw chunkError();
}

describe("missing script files", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("keeps the rest of the page when one preview fails", () => {
    render(<><p>Page content</p><PreviewBoundary><Broken /></PreviewBoundary></>);
    expect(screen.getByText("Page content")).toBeInTheDocument();
    expect(screen.getByText(/preview didn't load/i)).toBeInTheDocument();
  });

  it("reloads once, then stops so it cannot loop", () => {
    const reload = vi.fn();
    expect(reloadForMissingChunk(chunkError(), reload)).toBe(true);
    expect(reloadForMissingChunk(chunkError(), reload)).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("leaves other errors alone", () => {
    const reload = vi.fn();
    expect(isMissingChunk(new TypeError("x is undefined"))).toBe(false);
    expect(reloadForMissingChunk(new TypeError("x is undefined"), reload)).toBe(false);
    expect(reload).not.toHaveBeenCalled();
  });
});
