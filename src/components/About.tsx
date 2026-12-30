import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Box, Cloud, User } from "lucide-react";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export const About = () => {
  const [profileImage, setProfileImage] = useState<string>("");
  const reduceMotion = useReducedMotion();
  const aboutText =
    "I am a cybersecurity student at Purdue University. I work on cloud security and container security, and I also build and evaluate controls for AI agents.";
  const closingText =
    "I learn by building: hardening containers and Kubernetes clusters, writing IAM and admission controls, and automating security workflows. My first focus is cloud security and container security. I want to do that work at a cybersecurity firm, on the cloud and container platforms companies run in production.";
  const interests = [
    {
      icon: Cloud,
      title: "Cloud Security",
      description:
        "Securing cloud infrastructure, implementing IAM policies, and ensuring data protection across distributed systems.",
    },
    {
      icon: Bot,
      title: "AI Agent Security",
      description:
        "Using AI agents in security workflows and securing agents with sandboxes, egress controls, and prompt injection guardrails.",
    },
    {
      icon: Box,
      title: "Container Security",
      description:
        "Hardening container images, Kubernetes clusters, and runtimes with least privilege, supply chain checks, and admission controls.",
    },
  ];

  useEffect(() => {
    fetchProfileImage();
  }, []);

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

  return (
    <section className="section-block">
      <div className="site-shell">
        <SectionHeading title="About" icon={User} />

        <div className="grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease }}
          >
            <div className="overflow-hidden border border-border bg-card">
              {profileImage ? (
                <img src={profileImage} alt="Ritvik Indupuri" className="aspect-[4/5] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center bg-muted text-2xl text-muted-foreground">
                  RI
                </div>
              )}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Cybersecurity, Purdue University, 2028</p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.06, ease }}
            className="space-y-5"
          >
            <p className="text-lg leading-relaxed text-foreground">{aboutText}</p>
            <p className="leading-relaxed text-muted-foreground">{closingText}</p>
          </motion.div>
        </div>

        <div className="mt-14">
          <h3 className="font-serif text-2xl text-foreground">Core interests</h3>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {interests.map((interest, index) => (
              <motion.div
                key={interest.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.05, ease }}
                className="row-hover -mx-3 grid gap-2 px-3 py-5 sm:grid-cols-[200px_1fr] sm:gap-8"
              >
                <h4 className="flex items-center gap-2 font-medium text-foreground">
                  <SiteIcon icon={interest.icon} brass />
                  {interest.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{interest.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
