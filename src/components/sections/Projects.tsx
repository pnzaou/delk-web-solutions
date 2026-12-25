import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { ProjectsShapes } from "@/components/decorative/SectionShapes";
import talanaImage from "@/assets/talana-accueil.webp.asset.json";
import stockproxImage from "@/assets/stockprox.png.asset.json";

const projects = [
  {
    title: "Talana",
    category: "Application de rencontre",
    image: talanaImage.url,
    url: "https://www.talana.love/",
  },
  {
    title: "StockProx",
    category: "Plateforme SaaS",
    image: stockproxImage.url,
    url: "https://www.stockprox.com/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 bg-background overflow-hidden">
      <ProjectsShapes />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-wide uppercase">
            Nos Projets
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Des réalisations dont nous sommes fiers
          </h2>
          <p className="text-muted-foreground text-lg">
            Découvrez quelques-uns de nos projets récents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir le projet ${project.title} (nouvel onglet)`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              <div className="rounded-2xl aspect-[16/10] mb-5 overflow-hidden border border-border bg-card transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <img
                  src={project.image}
                  alt={`Aperçu du projet ${project.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
                <ExternalLink className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-accent transition-colors mt-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
