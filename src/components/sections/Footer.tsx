import { FooterShapes } from "@/components/decorative/SectionShapes";

const Footer = () => {
  return (
    <footer className="relative bg-hero py-16 overflow-hidden">
      <FooterShapes />
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-display font-bold text-hero-foreground mb-4">
              Technowle.
            </h3>
            <p className="text-hero-muted max-w-sm leading-relaxed">
              Votre partenaire pour des solutions web et mobile sur mesure. Innovation, qualité et performance au service de votre réussite.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-hero-foreground mb-4">Liens rapides</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-hero-muted hover:text-hero-foreground transition-colors text-sm">Services</a></li>
              <li><a href="#about" className="text-hero-muted hover:text-hero-foreground transition-colors text-sm">À propos</a></li>
              <li><a href="#projects" className="text-hero-muted hover:text-hero-foreground transition-colors text-sm">Projets</a></li>
              <li><a href="#contact" className="text-hero-muted hover:text-hero-foreground transition-colors text-sm">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-hero-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              <li><span className="text-hero-muted text-sm">Sites Web</span></li>
              <li><span className="text-hero-muted text-sm">Apps Mobile</span></li>
              <li><span className="text-hero-muted text-sm">Apps Web</span></li>
              <li><span className="text-hero-muted text-sm">UI/UX Design</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-hero-foreground/10 pt-8 text-center">
          <p className="text-hero-muted text-sm">
            © {new Date().getFullYear()} Technowle. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
