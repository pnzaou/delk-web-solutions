import { Linkedin, Facebook, Instagram } from "lucide-react";

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/company/technowle", icon: Linkedin },
  { label: "TikTok", href: "https://tiktok.com/@technowle", icon: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )},
  { label: "Facebook", href: "https://facebook.com/technowle", icon: Facebook },
  { label: "Instagram", href: "https://instagram.com/technowle", icon: Instagram },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <span className="text-sm font-bold tracking-tight text-foreground">
          Technowle<span className="text-primary">.</span>
        </span>

        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Technowle. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
