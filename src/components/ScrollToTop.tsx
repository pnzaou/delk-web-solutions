import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 300);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <Button
      type="button"
      variant="hero"
      size="icon"
      aria-label="Remonter en haut"
      title="Remonter en haut"
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 h-12 w-12 rounded-full animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none"
      onClick={() => window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      })}
    >
      <ArrowUp aria-hidden="true" />
    </Button>
  );
};

export default ScrollToTop;