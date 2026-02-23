import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import TechSection from "@/components/TechSection";
import WhySection from "@/components/WhySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Technowle — Agence de développement web & mobile";

    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("description", "Technowle conçoit vos applications web, applications mobiles et sites internet. Agence de développement de solutions digitales sur mesure.");
    setMeta("keywords", "développement web, application mobile, site internet, agence digitale, Technowle, développement sur mesure");
    setMeta("og:title", "Technowle — Agence de développement web & mobile", true);
    setMeta("og:description", "Applications web, apps mobiles, sites vitrines — Technowle transforme vos idées en produits performants.", true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Technowle — Agence de développement web & mobile");
    setMeta("twitter:description", "Applications web, apps mobiles, sites vitrines — Technowle transforme vos idées en produits performants.");

    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Technowle",
      description: "Agence de développement d'applications web, mobiles et de sites internet.",
      url: window.location.origin,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: "French",
      },
      sameAs: [],
    });
    document.head.appendChild(jsonLd);

    return () => { jsonLd.remove(); };
  }, []);

  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TechSection />
      <WhySection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
