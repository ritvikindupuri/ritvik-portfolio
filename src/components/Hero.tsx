import purdueLogo from "@/assets/purdue-logo.svg";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  const reduceMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="top" className="site-shell py-16 sm:py-24">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.5, ease }}
        className="max-w-3xl"
      >
        <p className="text-sm text-muted-foreground">Cybersecurity student at Purdue University</p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-6xl">
          Ritvik Indupuri
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          I work on cloud security and container security, and I also build controls for AI agents. I am looking for
          security internships at a cybersecurity firm.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("resume-section")}
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => scrollTo("projects-section")}
            className="inline-flex h-10 items-center rounded-md border border-border bg-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Projects
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <img src={purdueLogo} alt="" className="h-6 w-6" />
            Purdue University, 2024 to 2028
          </span>
          <a
            href="https://github.com/ritvikindupuri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ritvik-indupuri-4b6037288/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
};
