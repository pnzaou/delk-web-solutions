import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { beforeAll, describe, expect, it } from "vitest";

let doc: Document;
let html: string;

beforeAll(() => {
  html = readFileSync("dist/index.html", "utf8");
  doc = new JSDOM(html).window.document;
});

const meta = (selector: string) =>
  doc.querySelector(selector)?.getAttribute("content") ?? null;

describe("référencement", () => {
  it("expose le titre et la description dans le HTML servi", () => {
    expect(doc.querySelector("title")?.textContent).toBe(
      "Technowle. Développement Web & Mobile sur mesure",
    );
    expect(meta('meta[name="description"]')).toContain("Technowle. conçoit des sites web");
  });

  it("déclare une URL canonique absolue", () => {
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://technowle.com/",
    );
  });

  it("fournit une image Open Graph absolue avec ses dimensions", () => {
    expect(meta('meta[property="og:image"]')).toBe("https://technowle.com/og-image.png");
    expect(meta('meta[property="og:image:width"]')).toBe("1200");
    expect(meta('meta[property="og:image:height"]')).toBe("630");
    expect(meta('meta[name="twitter:card"]')).toBe("summary_large_image");
  });

  it("publie des données structurées Organization valides", () => {
    const raw = doc.querySelector('script[type="application/ld+json"]')?.textContent;
    expect(raw).toBeTruthy();

    const data = JSON.parse(raw!);
    const org = data["@graph"].find((node: { "@type": string }) => node["@type"] === "Organization");
    expect(org.name).toBe("Technowle.");
    expect(org.address.addressLocality).toBe("Pointe-Noire");
  });

  it("sert le contenu des sections en HTML, sans dépendre de JavaScript", () => {
    const text = doc.body.textContent ?? "";
    expect(text).toContain("Agence de");
    expect(text).toContain("Des solutions complètes pour votre présence digitale");
    expect(text).toContain("Une passion commune");
    expect(text).toContain("Parlons de votre projet");
    // Le texte long de « Voir plus » doit être indexable même replié
    expect(text).toContain("aventure humaine née de la passion");
  });

  it("déclare la page 404 en noindex", () => {
    const notFound = new JSDOM(readFileSync("dist/404.html", "utf8")).window.document;
    expect(notFound.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe(
      "noindex, follow",
    );
  });

  it("n'envoie comme JavaScript externe que le chargeur de l'illustration 3D", () => {
    const sources = [...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src")!);
    expect(sources).toHaveLength(1);
    expect(sources[0]).toContain("HeroIllustration");
    // three.js doit rester derrière l'import() conditionnel : ni dans le
    // chargeur, ni préchargé par la page.
    expect(readFileSync(`dist${sources[0]}`).byteLength).toBeLessThan(5_000);
    expect(doc.querySelectorAll('link[rel="modulepreload"]')).toHaveLength(0);
  });

  it("sert l'illustration du hero en image, sans dépendre de WebGL", () => {
    const image = doc.querySelector("[data-hero-scene] img");
    expect(image?.getAttribute("alt")).toContain("Bureau vu d'en haut");
    // Masquée sous 1024 px, elle ne doit pas y être téléchargée.
    const source = doc.querySelector("[data-hero-scene] source");
    expect(source?.getAttribute("media")).toBe("(min-width: 1024px)");
    expect(source?.getAttribute("srcset")).toContain("hero-bureau");
  });
});
