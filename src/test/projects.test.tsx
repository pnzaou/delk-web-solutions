import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Projects from "@/components/sections/Projects";

describe("projets", () => {
  it("affiche uniquement Talana et StockProx avec leurs liens exacts", () => {
    render(<Projects />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Voir le projet Talana (nouvel onglet)" })).toHaveAttribute(
      "href",
      "https://www.talana.love/",
    );
    expect(screen.getByRole("link", { name: "Voir le projet StockProx (nouvel onglet)" })).toHaveAttribute(
      "href",
      "https://www.stockprox.com/",
    );
  });
});
