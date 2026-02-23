import { motion } from "framer-motion";

const technologies = [
  { name: "React", icon: "⚛️" },
  { name: "React Native", icon: "📱" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "TS" },
  { name: "Node.js", icon: "🟢" },
  { name: "Flutter", icon: "🦋" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" },
  { name: "Figma", icon: "🎨" },
  { name: "Firebase", icon: "🔥" },
  { name: "Tailwind CSS", icon: "🌊" },
];

const TechSection = () => {
  return (
    <section id="tech" className="border-t border-border py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-xs font-medium text-primary">
            // technologies
          </span>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Notre stack technique
          </h2>
          <p className="mx-auto max-w-lg text-base text-muted-foreground">
            On maîtrise les technologies les plus demandées pour livrer des produits modernes et performants.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
            >
              <span className="text-2xl leading-none">{tech.icon}</span>
              <span className="text-xs font-medium text-muted-foreground">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSection;
