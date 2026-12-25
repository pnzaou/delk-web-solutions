import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ScrollToTop from "@/components/ScrollToTop";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

describe("retour en haut", () => {
  it("apparaît après défilement et disparaît au retour en haut", () => {
    render(<ScrollToTop />);
    expect(screen.queryByRole("button", { name: "Remonter en haut" })).not.toBeInTheDocument();
    Object.defineProperty(window, "scrollY", { value: 500, configurable: true });
    fireEvent.scroll(window);
    expect(screen.getByRole("button", { name: "Remonter en haut" })).toBeVisible();
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    fireEvent.scroll(window);
    expect(screen.queryByRole("button", { name: "Remonter en haut" })).not.toBeInTheDocument();
  });

  it("demande un retour fluide au sommet au clic", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    Object.defineProperty(window, "scrollY", { value: 500, configurable: true });
    render(<ScrollToTop />);
    fireEvent.click(screen.getByRole("button", { name: "Remonter en haut" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});