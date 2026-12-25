import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle, ChevronRight } from "lucide-react";
import { AboutIllustration } from "@/components/illustrations/AboutIllustration";
import { AboutShapes } from "@/components/decorative/SectionShapes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const points = [
  "Équipe passionnée et expérimentée",
  "Approche agile et itérative",
  "Technologies modernes et performantes",
  "Support et accompagnement continus",
];

const About = () => {
  const [expanded, setExpanded] = useState("");

  return (
    <section id="about" className="relative py-24 bg-section-alt overflow-hidden">
      <AboutShapes />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AboutIllustration />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-semibold text-sm tracking-wide uppercase">
              Notre histoire
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Une passion commune, une vision partagée du numérique.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Aujourd'hui, nous mettons notre savoir-faire, notre complémentarité et notre passion
              au service des entreprises, des entrepreneurs et de tous ceux qui souhaitent donner
              une dimension numérique à leurs projets. Chaque réalisation est pour nous une
              nouvelle occasion d'innover, de progresser et de contribuer, à notre échelle, à la
              transformation digitale.
            </p>
            <Accordion type="single" collapsible value={expanded} onValueChange={setExpanded} className="mt-4">
              <AccordionItem value="history" className="border-none">
                <AccordionTrigger className="justify-start gap-2 text-accent text-base font-semibold hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 rounded-sm [&>svg]:hidden">
                  {expanded ? "Voir moins" : "Voir plus"}
                  <span aria-hidden="true" className="inline-flex">
                    <ChevronRight className={`h-5 w-5 transition-transform duration-500 motion-reduce:transition-none ${expanded ? "-rotate-90" : "rotate-0"}`} />
                  </span>
                </AccordionTrigger>
                <AccordionContent
                  className="space-y-6 text-muted-foreground text-lg leading-relaxed pt-2"
                  style={{ animationDuration: "550ms", animationTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  <p>
                    Technowle. est avant tout une aventure humaine née de la passion d'un groupe de développeurs
                    originaires de la République du Congo, notamment de Brazzaville et de Pointe-Noire. Réunis
                    par un intérêt commun pour la technologie et les nouvelles possibilités qu'offre le
                    numérique, nous partageons une même ambition : mettre nos compétences et notre créativité
                    au service de projets innovants.
                  </p>
                  <p>
                    Issus de différents horizons et disposant de compétences complémentaires, nous
                    évoluons dans plusieurs domaines du numérique, notamment le développement web et
                    logiciel, la programmation, le graphisme, le design numérique ainsi que l'analyse
                    et le traitement des données. Cette diversité constitue l'une de nos principales
                    forces : elle nous permet de croiser les idées, de partager nos connaissances et
                    d'apporter des réponses adaptées à des problématiques variées.
                  </p>
                  <p>
                    Au-delà de nos compétences techniques, nous sommes animés par une volonté constante
                    d'apprendre, d'explorer de nouvelles technologies et de repousser les limites de ce
                    qui est possible. Nous sommes convaincus que la technologie ne doit pas seulement
                    servir à créer des outils, mais aussi à simplifier le quotidien, améliorer les
                    performances et ouvrir de nouvelles perspectives.
                  </p>
                  <p>
                    C'est de cette vision qu'est née Technowle., avec l'ambition de construire une
                    structure capable de transformer les idées en réalisations concrètes et de rendre
                    les solutions numériques accessibles, pertinentes et performantes.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <ul className="mt-6 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <CheckCircle aria-hidden="true" className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
