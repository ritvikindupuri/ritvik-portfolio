import purdueLogo from "@/assets/purdue-logo.svg";
import { FloatingSkillsKeyboard } from "@/components/FloatingSkillsKeyboard";
import { SiteIcon } from "@/components/SiteIcon";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { FileDown, FolderKanban, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  const reduceMotion = useReducedMotion();
  const [profileImage, setProfileImage] = useState("");

  useEffect(() => {
    const fetchProfileImage = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("profile_image_url")
        .not("profile_image_url", "is", null)
        .limit(1)
        .maybeSingle();

      if (data?.profile_image_url) {
        setProfileImage(data.profile_image_url);
      }
    };

    fetchProfileImage();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="top" className="site-shell py-14 pb-28 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,26rem)] lg:gap-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease }}
          className="max-w-2xl"
        >
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.05, ease }}
            className="text-sm text-muted-foreground"
          >
            Cybersecurity student at Purdue University
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.1, ease }}
            className="mt-3 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-6xl"
          >
            Ritvik Indupuri
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.16, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            I focus on cloud and container security, and I build security controls for AI agents. I'm looking for a
            security internship at a cybersecurity firm for summer 2027.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.22, ease }}
            className="mt-7 flex items-center gap-3"
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Ritvik Indupuri"
                className="h-12 w-12 rounded-full border border-border object-cover"
              />
            ) : null}
            <p className="text-sm leading-relaxed text-foreground">
              Currently Intelligence Intern at <span className="text-primary">CrowdStrike</span>
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : 0.28, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo("resume-section")}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <FileDown className="h-4 w-4" strokeWidth={1.5} />
              Resume
            </button>
            <button
              type="button"
              onClick={() => scrollTo("projects-section")}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-transparent px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <FolderKanban className="h-4 w-4" strokeWidth={1.5} />
              Projects
            </button>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.34, ease }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <img src={purdueLogo} alt="" className="h-6 w-6" />
              Purdue University, 2024 to 2028
            </span>
            <a href="https://github.com/ritvikindupuri" target="_blank" rel="noopener noreferrer" className="text-link">
              <SiteIcon icon={Github} brass />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ritvik-indupuri-4b6037288/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <SiteIcon icon={Linkedin} brass />
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        <div className="flex justify-center lg:justify-end">
          <FloatingSkillsKeyboard />
        </div>
      </div>
    </section>
  );
};
