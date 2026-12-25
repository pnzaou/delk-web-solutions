import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, MapPin } from "lucide-react";
import { ContactShapes } from "@/components/decorative/SectionShapes";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom (2 caractères minimum).").max(100, "Le nom est limité à 100 caractères."),
  email: z.string().trim().email("Indiquez une adresse e-mail valide.").max(255, "L’adresse e-mail est limitée à 255 caractères."),
  subject: z.string().trim().min(2, "Indiquez le sujet de votre message.").max(150, "Le sujet est limité à 150 caractères."),
  message: z.string().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).").max(2000, "Le message est limité à 2 000 caractères."),
  trap: z.string().max(200),
});

const emptyForm = { name: "", email: "", subject: "", message: "", trap: "" };

const inputClassName = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all";

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isSent, setIsSent] = useState(false);

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSent(false);

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Vérifiez les informations saisies.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error: submitError } = await supabase.functions.invoke("submit-contact", {
        body: parsed.data,
      });

      if (submitError) {
        throw submitError;
      }

      setFormData({ ...emptyForm });
      setIsSent(true);
    } catch {
      setError("Votre message n’a pas pu être envoyé. Réessayez dans un instant.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative pb-40 pt-24 bg-section-alt overflow-hidden">
      <ContactShapes />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-semibold text-sm tracking-wide uppercase">
              Contact
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Parlons de votre projet
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Vous avez une idée ? Discutons-en ensemble et trouvons la meilleure solution pour la concrétiser.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium">contact@technowle.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Adresse</p>
                  <p className="text-foreground font-medium">Pointe-Noire, République du Congo</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-8 border border-border shadow-sm"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="contact-name" className="text-sm font-medium text-foreground mb-2 block">Nom</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Votre nom"
                  className={inputClassName}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={255}
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="votre@email.com"
                  className={inputClassName}
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="contact-subject" className="text-sm font-medium text-foreground mb-2 block">Sujet</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                value={formData.subject}
                onChange={(event) => updateField("subject", event.target.value)}
                placeholder="Le sujet de votre message"
                className={inputClassName}
              />
            </div>
            <div className="mb-6">
              <label htmlFor="contact-message" className="text-sm font-medium text-foreground mb-2 block">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={2000}
                value={formData.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Décrivez votre projet..."
                className={`${inputClassName} resize-none`}
              />
            </div>
            <div className="absolute -left-[10000px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contact-website">Ne pas remplir</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.trap}
                onChange={(event) => updateField("trap", event.target.value)}
              />
            </div>
            {error && <p role="alert" className="text-destructive text-sm mb-4">{error}</p>}
            {isSent && (
              <p role="status" className="text-foreground text-sm font-medium mb-4">
                Merci ! Votre message a bien été envoyé.
              </p>
            )}
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
            </Button>
          </motion.form>
        </div>
      </div>
      {/* Wave separator vers le footer */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="w-full h-[80px] md:h-[130px] block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 80C120 40 240 110 360 70C480 30 600 100 720 60C840 20 960 90 1080 50C1200 10 1320 80 1440 45V150H0V80Z"
            fill="hsl(var(--hero-bg))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Contact;
