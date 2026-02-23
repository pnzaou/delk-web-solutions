const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="text-sm font-bold tracking-tight text-foreground">
          Technowle<span className="text-primary">.</span>
        </span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Technowle. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
