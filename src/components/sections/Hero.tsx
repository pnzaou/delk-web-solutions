import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a
          href="/"
          className={`text-2xl font-display font-bold transition-colors duration-300 ${
            scrolled ? "text-accent" : "text-accent-foreground"
          }`}
        >
          Technowle.
        </a>
        <div className="hidden md:flex items-center gap-8">
          {[
            { href: "/", label: "Accueil" },
            { href: "#about", label: "À propos" },
            { href: "#services", label: "Services" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors text-sm font-medium ${
                scrolled
                  ? "text-foreground hover:text-accent"
                  : "text-accent-foreground/80 hover:text-accent-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <Button
          variant={scrolled ? "default" : "hero"}
          size="sm"
          className="hidden md:inline-flex rounded-full px-6"
        >
          Démarrer
        </Button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-accent">
      <Navbar />

      {/* Large organic blobs with animations */}
      <motion.div
        className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] bg-accent opacity-100 z-0"
        animate={{ scale: [1, 1.03, 1], rotate: [0, 1, -1, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 right-20 w-[400px] h-[400px] rounded-[60%_40%_30%_70%/50%_60%_40%_50%] bg-[hsl(15_85%_65%)] z-0"
        animate={{ scale: [1, 1.05, 1], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute -top-10 left-1/3 w-[250px] h-[250px] rounded-[50%_50%_40%_60%/60%_40%_60%_40%] bg-[hsl(8_75%_55%)] opacity-60 z-0"
        animate={{ y: [0, -10, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Bottom-left blobs */}
      <motion.div
        className="absolute -bottom-40 -left-32 w-[500px] h-[500px] rounded-[50%_60%_40%_70%/60%_40%_60%_50%] bg-accent opacity-90 z-0"
        animate={{ scale: [1, 1.03, 1], rotate: [0, -1, 1, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-[200px] h-[200px] rounded-[60%_40%_50%_50%/50%_60%_40%_50%] bg-[hsl(18_90%_68%)] opacity-70 z-0"
        animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />

      {/* Small floating blobs */}
      <motion.div
        className="absolute top-1/4 left-8 w-[60px] h-[60px] rounded-[60%_40%_50%_50%/50%_60%_40%_50%] bg-[hsl(20_80%_72%)] opacity-50 z-0"
        animate={{ y: [0, -12, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-2/3 right-1/4 w-[40px] h-[40px] rounded-full bg-accent-foreground/20 z-0"
        animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-[90px] h-[90px] rounded-[45%_55%_50%_50%/55%_45%_55%_45%] bg-[hsl(10_70%_58%)] opacity-40 z-0"
        animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* White curved content area */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120C0 120 300 40 600 100C900 160 1100 60 1300 120C1440 160 1440 120 1440 120V900H0V120Z"
            fill="hsl(var(--background))"
            fillOpacity="0.96"
          />
        </svg>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0 z-[2] pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[80px] md:h-[120px] block"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 60C180 20 360 90 540 60C720 30 900 80 1080 50C1260 20 1380 70 1440 50V120H0V60Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <div className="container relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-foreground leading-tight mb-6">
              Agence de
              <br />
              développement
              <br />
              <span className="text-accent">web & mobile</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-sm mb-3 leading-relaxed">
              Applications web, mobile et sites vitrines sur mesure. Nous
              transformons vos idées en solutions digitales performantes.
            </p>
            <a
              href="#services"
              className="text-accent text-sm font-medium hover:underline mb-8 inline-flex items-center gap-2"
            >
              En savoir plus <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Button variant="hero" size="lg" className="rounded-full px-8" asChild>
                <a href="#contact">Nous contacter</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
