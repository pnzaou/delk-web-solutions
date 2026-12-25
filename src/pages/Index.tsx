import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Technowle.",
    "url": "https://technowle.com",
    "description": "Agence de développement web et mobile. Sites vitrines, applications web et mobile sur mesure.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Pointe-Noire",
      "addressCountry": "CG"
    },
    "sameAs": []
  };

  return (
    <>
      <Helmet>
        <title>Technowle. — Développement Web & Mobile sur mesure</title>
        <meta name="description" content="Technowle. conçoit des sites web, applications mobiles et solutions digitales performantes. Votre partenaire de confiance pour vos projets numériques." />
        <meta name="keywords" content="développement web, application mobile, site vitrine, agence digitale, Technowle., solutions web" />
        <link rel="canonical" href="https://technowle.com" />
        <meta property="og:title" content="Technowle. — Développement Web & Mobile sur mesure" />
        <meta property="og:description" content="Technowle. conçoit des sites web, applications mobiles et solutions digitales performantes." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://technowle.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Technowle. — Développement Web & Mobile" />
        <meta name="twitter:description" content="Agence de développement web et mobile. Solutions digitales sur mesure." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <main>
        <Hero />
        <Services />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Index;
