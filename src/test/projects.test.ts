import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { beforeAll, describe, expect, it } from "vitest";

let doc: Document;

beforeAll(() => {
  doc = new JSDOM(readFileSync("dist/index.html", "utf8")).window.document;
});

describe("projets", () => {
  it("affiche uniquement Talana et StockProx avec leurs liens exacts", () => {
    const section = doc.getElementById("projects")!;
    const links = section.querySelectorAll("a[href^='https://']");

    expect(links).toHaveLength(2);
    expect(
      section.querySelector('a[aria-label="Voir le projet Talana (nouvel onglet)"]')
        ?.getAttribute("href"),
    ).toBe("https://www.talana.love/");
    expect(
      section.querySelector('a[aria-label="Voir le projet StockProx (nouvel onglet)"]')
        ?.getAttribute("href"),
    ).toBe("https://www.stockprox.com/");
  });

  it("sert des aperçus responsives avec dimensions pour éviter le décalage de mise en page", () => {
    const images = doc.getElementById("projects")!.querySelectorAll("img");

    expect(images).toHaveLength(2);
    for (const img of images) {
      expect(img.getAttribute("srcset")).toBeTruthy();
      expect(img.getAttribute("width")).toBeTruthy();
      expect(img.getAttribute("height")).toBeTruthy();
      expect(img.getAttribute("loading")).toBe("lazy");
      expect(img.getAttribute("alt")).toMatch(/Aperçu du projet/);
    }
  });
});
