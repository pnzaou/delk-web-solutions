/**
 * Contrat commun aux deux langues.
 *
 * Les textes vivent dans `fr/` et `en/`, un fichier par section. Les deux
 * dossiers se conforment à ce type : si une clé manque ou si un libellé est
 * oublié, `npm run check` échoue au lieu de laisser un texte français
 * traîner sur la page anglaise.
 */

export interface MetaDictionary {
  /** Valeur de l'attribut `lang` du <html> et de `inLanguage` (JSON-LD). */
  htmlLang: string;
  /** Format Open Graph, avec un underscore : `fr_FR`, `en_US`. */
  ogLocale: string;
  organizationDescription: string;
  ogImageAlt: string;
  home: {
    title: string;
    description: string;
  };
  notFound: {
    title: string;
    description: string;
    message: string;
    back: string;
  };
}

export interface NavDictionary {
  logoAria: string;
  /** Un `href` qui commence par « # » reste tel quel, les autres sont préfixés
      par la langue courante. */
  links: { href: string; label: string }[];
  cta: string;
  languageLabel: string;
}

export interface HeroDictionary {
  /** Le titre est coupé à la main pour garder le même rythme visuel dans les
      deux langues : les lignes avant l'accent, l'accent coloré, puis la suite. */
  title: {
    before: string[];
    accent: string;
    after: string[];
  };
  description: string;
  learnMore: string;
  cta: string;
  /** Texte alternatif de l'illustration du bureau. */
  illustrationAlt: string;
}

export type ServiceKey = "websites" | "mobileApps" | "webApps" | "design";

export interface ServicesDictionary {
  eyebrow: string;
  title: string;
  description: string;
  items: Record<ServiceKey, { title: string; description: string }>;
}

export interface AboutDictionary {
  eyebrow: string;
  title: string;
  intro: string;
  showMore: string;
  showLess: string;
  /** Texte long replié derrière « Voir plus », servi dans le HTML pour rester
      indexable. */
  paragraphs: string[];
  points: string[];
}

export type ProjectKey = "talana" | "stockprox";

export interface ProjectsDictionary {
  eyebrow: string;
  title: string;
  description: string;
  /** Gabarits : `{title}` est remplacé par le nom du projet. */
  linkAria: string;
  imageAlt: string;
  items: Record<ProjectKey, { category: string }>;
}

/** Libellés repris par le script du formulaire, passés au navigateur via
    l'attribut `data-messages`. */
export interface ContactFormMessages {
  submit: string;
  submitting: string;
  errors: {
    nameShort: string;
    nameLong: string;
    emailInvalid: string;
    emailLong: string;
    subjectShort: string;
    subjectLong: string;
    messageShort: string;
    messageLong: string;
    network: string;
  };
}

export interface ContactDictionary {
  eyebrow: string;
  title: string;
  description: string;
  emailLabel: string;
  addressLabel: string;
  address: string;
  form: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    subject: { label: string; placeholder: string };
    message: { label: string; placeholder: string };
    honeypot: string;
    success: string;
    messages: ContactFormMessages;
  };
}

export interface FooterDictionary {
  tagline: string;
  quickLinksTitle: string;
  quickLinks: { href: string; label: string }[];
  servicesTitle: string;
  services: string[];
  /** Gabarit : `{year}` est remplacé par l'année courante. */
  rights: string;
}

export interface CommonDictionary {
  scrollTop: string;
}

export interface Dictionary {
  meta: MetaDictionary;
  nav: NavDictionary;
  hero: HeroDictionary;
  services: ServicesDictionary;
  about: AboutDictionary;
  projects: ProjectsDictionary;
  contact: ContactDictionary;
  footer: FooterDictionary;
  common: CommonDictionary;
}
