import type { ContactDictionary } from "@/i18n/types";

export const contact: ContactDictionary = {
  eyebrow: "Contact",
  title: "Parlons de votre projet",
  description:
    "Vous avez une idée ? Discutons-en ensemble et trouvons la meilleure solution pour la concrétiser.",
  emailLabel: "Email",
  addressLabel: "Adresse",
  address: "Pointe-Noire, République du Congo",
  form: {
    name: { label: "Nom", placeholder: "Votre nom" },
    email: { label: "Email", placeholder: "votre@email.com" },
    subject: { label: "Sujet", placeholder: "Le sujet de votre message" },
    message: { label: "Message", placeholder: "Décrivez votre projet..." },
    honeypot: "Ne pas remplir",
    success: "Merci ! Votre message a bien été envoyé.",
    messages: {
      submit: "Envoyer le message",
      submitting: "Envoi en cours...",
      errors: {
        nameShort: "Indiquez votre nom (2 caractères minimum).",
        nameLong: "Le nom est limité à 100 caractères.",
        emailInvalid: "Indiquez une adresse e-mail valide.",
        emailLong: "L’adresse e-mail est limitée à 255 caractères.",
        subjectShort: "Indiquez le sujet de votre message.",
        subjectLong: "Le sujet est limité à 150 caractères.",
        messageShort: "Décrivez votre projet en quelques mots (10 caractères minimum).",
        messageLong: "Le message est limité à 2 000 caractères.",
        network: "Votre message n’a pas pu être envoyé. Réessayez dans un instant.",
      },
    },
  },
};
