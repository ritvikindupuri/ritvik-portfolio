import { SiteIcon } from "@/components/SiteIcon";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Briefcase, Cpu, FileText, FolderKanban, Mail, User } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { id: "about-section", label: "About", icon: User },
  { id: "experience-section", label: "Experience", icon: Briefcase },
  { id: "projects-section", label: "Projects", icon: FolderKanban },
  { id: "skills-section", label: "Skills", icon: Cpu },
  { id: "certs-section", label: "Certifications", icon: Award },
  { id: "docs-section", label: "Docs", icon: FileText },
  { id: "contact-section", label: "Contact", icon: Mail },
];

const spySections: Array<{ id: string; navId: string | null }> = [
  { id: "about-section", navId: "about-section" },
  { id: "experience-section", navId: "experience-section" },
  { id: "featured-projects-section", navId: "projects-section" },
  { id: "projects-section", navId: "projects-section" },
  { id: "security-tools-section", navId: "projects-section" },
  { id: "skills-section", navId: "skills-section" },
  { id: "certs-section", navId: "certs-section" },
  { id: "docs-section", navId: "docs-section" },
  { id: "resume-section", navId: null },
  { id: "contact-section", navId: "contact-section" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateFromScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      const marker = 96;
      let current: string | null = null;
      for (const section of spySections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = section.navId;
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = "contact-section";
      setActiveId(current);
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  const goTo = (id: string) => {
    const scrollToSection = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    };
    if (open) {
      setOpen(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(scrollToSection);
      });
      return;
    }
    scrollToSection();
  };

  const linkClass = (id: string, mobile = false) => {
    const active = activeId === id;
    return [
      mobile ? "inline-flex items-center gap-2 py-2 text-left text-sm" : "inline-flex items-center gap-1.5 text-sm",
      "transition-colors",
      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      active ? "underline decoration-primary decoration-1 underline-offset-8" : "",
    ].join(" ");
  };

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="site-shell flex h-14 items-center justify-between gap-4">
        <button
          type="button"
          className="font-serif text-lg text-foreground"
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
        >
          Ritvik Indupuri
        </button>
        <nav className="hidden items-center gap-4 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => goTo(link.id)}
              className={linkClass(link.id)}
              aria-current={activeId === link.id ? "true" : undefined}
            >
              <SiteIcon icon={link.icon} brass={activeId === link.id} className="h-3.5 w-3.5" />
              {link.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="text-sm text-muted-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            className="border-t border-border lg:hidden"
            aria-label="Mobile"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <div className="site-shell flex flex-col py-3">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className={linkClass(link.id, true)}
                  aria-current={activeId === link.id ? "true" : undefined}
                >
                  <SiteIcon icon={link.icon} brass={activeId === link.id} />
                  {link.label}
                </button>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
      <div
        className="relative h-0.5 w-full bg-border"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="absolute inset-y-0 left-0 bg-primary"
          style={{
            width: `${progress}%`,
            transition: reduceMotion ? "none" : "width 120ms linear",
          }}
        />
      </div>
    </header>
  );
};
