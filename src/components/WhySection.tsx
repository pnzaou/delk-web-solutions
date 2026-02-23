import { motion } from "framer-motion";
import { Zap, Shield, Users, Rocket } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "Rapide & efficace",
    description: "Des délais tenus et une communication transparente à chaque étape du projet.",
  },
  {
    icon: Shield,
    title: "Qualité garantie",
    description: "Code propre, testé et maintenable. On construit pour durer.",
  },
  {
    icon: Users,
    title: "Approche humaine",
    description: "Une équipe à l'écoute qui comprend vos enjeux business et techniques.",
  },
  {
    icon: Rocket,
    title: "Technologies modernes",
    description: "On utilise les meilleurs outils du marché pour des résultats performants.",
  },
];

const WhySection = () => {
  return (
    <section id="why" className="border-t border-border py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-xl"
        >
          <span className="mb-4 inline-block font-mono text-xs font-medium text-primary">
            // pourquoi nous
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pourquoi choisir Technowle ?
          </h2>
          <p className="text-base text-muted-foreground">
            On ne livre pas juste du code — on livre des produits qui font la différence.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <reason.icon size={20} />
              </div>
              <h3 className="mb-2 text-base font-bold text-foreground">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
