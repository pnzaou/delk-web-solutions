import { motion } from "framer-motion";
import portfolioEcommerce from "@/assets/portfolio-ecommerce.jpg";
import portfolioFintech from "@/assets/portfolio-fintech.jpg";
import portfolioHealth from "@/assets/portfolio-health.jpg";
import portfolioRealestate from "@/assets/portfolio-realestate.jpg";

const projects = [
  {
    title: "Dashboard E-commerce",
    category: "Application Web",
    description: "Plateforme complète de gestion e-commerce avec analytics en temps réel et gestion des commandes.",
    image: portfolioEcommerce,
  },
  {
    title: "App Fintech Mobile",
    category: "Application Mobile",
    description: "Application bancaire mobile avec gestion de comptes, paiements et suivi des dépenses.",
    image: portfolioFintech,
  },
  {
    title: "Plateforme Santé",
    category: "Application Web",
    description: "Système de prise de rendez-vous médicaux en ligne avec gestion des dossiers patients.",
    image: portfolioHealth,
  },
  {
    title: "Portail Immobilier",
    category: "Site Web",
    description: "Plateforme d'annonces immobilières avec recherche avancée et visites virtuelles.",
    image: portfolioRealestate,
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="border-t border-border py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-xl"
        >
          <span className="mb-4 inline-block font-mono text-xs font-medium text-primary">
            // portfolio
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nos réalisations
          </h2>
          <p className="text-base text-muted-foreground">
            Quelques projets qui illustrent notre savoir-faire et notre exigence.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={`Projet ${project.title} réalisé par Technowle`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="mb-2 inline-block font-mono text-xs font-medium text-primary">
                  {project.category}
                </span>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
