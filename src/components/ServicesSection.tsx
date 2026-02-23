import { motion } from "framer-motion";
import { Globe, Smartphone, Code2, Server } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Sites Web",
    description:
      "Sites vitrines, landing pages et plateformes web sur mesure. Design moderne, performances optimales et SEO intégré.",
  },
  {
    icon: Smartphone,
    title: "Apps Mobiles",
    description:
      "Applications iOS et Android natives ou cross-platform. Expérience utilisateur fluide et intuitive.",
  },
  {
    icon: Code2,
    title: "Apps Web",
    description:
      "Applications web complexes, SaaS, dashboards et outils métier. Architecture robuste et scalable.",
  },
  {
    icon: Server,
    title: "Solutions Sur Mesure",
    description:
      "API, intégrations, automatisations et infrastructure cloud. On s'adapte à vos besoins spécifiques.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="border-t border-border py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-xl"
        >
          <span className="mb-4 inline-block font-mono text-xs font-medium text-primary">
            // nos services
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ce qu'on fait de mieux
          </h2>
          <p className="text-base text-muted-foreground">
            De l'idée au produit fini, on couvre tout le spectre du développement digital.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group rounded-xl border border-border bg-card p-8 transition-colors hover:border-primary/30"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-primary">
                <service.icon size={22} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
