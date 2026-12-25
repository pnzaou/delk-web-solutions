import { motion } from "framer-motion";
import { Smartphone, Globe, Code, Palette } from "lucide-react";
import { ServicesShapes } from "@/components/decorative/SectionShapes";

const services = [
  {
    icon: Globe,
    title: "Sites Web",
    description: "Sites vitrines modernes et performants qui captent l'attention et convertissent vos visiteurs.",
  },
  {
    icon: Smartphone,
    title: "Applications Mobile",
    description: "Apps iOS et Android natives ou cross-platform, fluides et intuitives pour vos utilisateurs.",
  },
  {
    icon: Code,
    title: "Applications Web",
    description: "Plateformes web sur mesure, robustes et scalables pour digitaliser vos processus métier.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Interfaces utilisateur élégantes pensées pour offrir la meilleure expérience à vos clients.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-background overflow-hidden">
      <ServicesShapes />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-wide uppercase">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Des solutions complètes pour votre présence digitale
          </h2>
          <p className="text-muted-foreground text-lg">
            De la conception à la mise en production, nous vous accompagnons à chaque étape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group p-8 rounded-xl bg-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
