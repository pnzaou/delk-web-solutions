import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { beforeAll, describe, expect, it } from "vitest";

let fr: Document;
let en: Document;

const read = (path: string) => new JSDOM(readFileSync(path, "utf8")).window.document;

beforeAll(() => {
  fr = read("dist/index.html");
  en = read("dist/en/index.html");
});

const text = (doc: Document) => doc.body.textContent ?? "";

describe("bilingue", () => {
  it("génère les deux langues en HTML statique, sans appel réseau", () => {
    expect(fr.documentElement.getAttribute("lang")).toBe("fr");
    expect(en.documentElement.getAttribute("lang")).toBe("en");

    // Les dictionnaires sont consommés au build : rien n'est chargé ensuite.
    // Le seul script externe est le chargeur de l'illustration 3D du hero.
    expect(en.querySelectorAll('script[src]:not([src*="HeroIllustration"])')).toHaveLength(0);
    expect(text(en)).toContain("Let's talk about your project");
    expect(text(fr)).toContain("Parlons de votre projet");
  });

  it("traduit tout le contenu servi, sans laisser de français sur la page anglaise", () => {
    const content = text(en);
    for (const orphan of ["Démarrer", "Nous contacter", "Voir plus", "Liens rapides", "Adresse"]) {
      expect(content).not.toContain(orphan);
    }
  });

  it("déclare la traduction de chaque page aux moteurs de recherche", () => {
    for (const doc of [fr, en]) {
      const alternates = [...doc.querySelectorAll('link[rel="alternate"]')].map((link) => [
        link.getAttribute("hreflang"),
        link.getAttribute("href"),
      ]);

      expect(alternates).toEqual([
        ["fr", "https://technowle.com/"],
        ["en", "https://technowle.com/en/"],
        ["x-default", "https://technowle.com/"],
      ]);
    }

    expect(fr.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://technowle.com/",
    );
    expect(en.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://technowle.com/en/",
    );
  });

  it("offre les deux drapeaux dans la navbar, en liens vers les pages traduites", () => {
    for (const doc of [fr, en]) {
      const group = doc.querySelector("nav div[role='group']")!;
      const links = [...group.querySelectorAll("a")];

      expect(links.map((link) => link.getAttribute("href"))).toEqual(["/", "/en/"]);
      expect(links.map((link) => link.getAttribute("hreflang"))).toEqual(["fr", "en"]);
      // Le drapeau seul ne dit rien à un lecteur d'écran : le nom de la langue
      // doit rester dans le DOM.
      expect(links.map((link) => link.textContent?.trim())).toEqual(["Français", "English"]);
      // Drapeaux dessinés en SVG, pas en emoji (absents sous Windows).
      expect(group.querySelectorAll("svg")).toHaveLength(2);
    }

    expect(fr.querySelector("nav a[aria-current='true']")?.getAttribute("href")).toBe("/");
    expect(en.querySelector("nav a[aria-current='true']")?.getAttribute("href")).toBe("/en/");
  });

  it("remplace le libellé du bouton d'appel à l'action par une icône sur mobile", () => {
    // Le lien « Contact » du menu pointe vers la même ancre : le bouton est
    // celui qui porte le pictogramme.
    const cta = [...fr.querySelectorAll('nav a[href="#contact"]')].find((link) =>
      link.querySelector("svg"),
    )!;

    // Rond sur mobile, pilule avec libellé à partir de `md`.
    expect(cta.getAttribute("class")).toContain("w-9 md:w-auto");
    // L'icône disparaît dès que le libellé s'affiche, et inversement.
    expect(cta.querySelector("svg")?.getAttribute("class")).toContain("md:hidden");
    expect(cta.querySelector("span")?.getAttribute("class")).toBe("sr-only md:not-sr-only");
    expect(cta.textContent?.trim()).toBe("Démarrer");
  });

  it("sert une page 404 par langue", () => {
    const notFound = read("dist/en/404/index.html");

    expect(notFound.documentElement.getAttribute("lang")).toBe("en");
    expect(notFound.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe(
      "noindex, follow",
    );
    expect(text(notFound)).toContain("This page does not exist");
  });
});
