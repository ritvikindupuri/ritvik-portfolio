import { ProjectMark } from "@/components/ProjectMark";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, Wrench } from "lucide-react";

interface SecurityTool {
  name: string;
  tagline: string;
  description: string;
  platform: string;
  tryUrl?: string;
  sourceUrl?: string;
  skills: string[];
}

const securityTools: SecurityTool[] = [
  {
    name: "AgentPot",
    tagline: "Agentic honeypot that baits AI agents with decoys",
    description:
      "Logs agent behavior when they interact with fake infrastructure tools, secrets, and documentation lures.",
    platform: "MCP Registry",
    tryUrl: "https://agentpot-app.vercel.app",
    sourceUrl: "https://github.com/ritvikindupuri/AgentPot",
    skills: ["Honeypot", "MCP", "Threat Intel"],
  },
  {
    name: "Lume Skill Detection",
    tagline: "Scans Claude skills for malicious intent before install",
    description:
      "Runs 35 offline checks for prompt injection, credential theft, and exfiltration patterns in skill files.",
    platform: "Claude skill",
    tryUrl: "https://lume---skill-detection.codeworker.workers.dev/",
    sourceUrl: "https://github.com/ritvikindupuri/Lume---Skill-detection",
    skills: ["Static Analysis", "AI Security", "OWASP"],
  },
  {
    name: "MCP Package Impersonation Auditor",
    tagline: "Audits installed MCP packages for supply-chain attacks",
    description:
      "Catches typosquats, wrong publishers, install scripts, and hidden data exfiltration in your MCP setup.",
    platform: "Claude skill",
    tryUrl: "https://www.agensi.io/skills/mcp-package-impersonation-auditor",
    skills: ["Supply Chain", "MCP", "SAST"],
  },
  {
    name: "AWS IR Pack",
    tagline: "GuardDuty + CloudTrail incident response workflows",
    description:
      "Triages AWS threats with ready Athena queries, timelines, and confirmation-gated containment playbooks.",
    platform: "Claude skill",
    tryUrl: "https://www.agensi.io/skills/aws-ir-pack-guardduty-cloudtrail-incident-response",
    skills: ["Incident Response", "AWS", "DFIR"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export const SecurityTools = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <SectionHeading
        title="Security tools"
        icon={Wrench}
        description="Open-source tools for AI agents and cloud infrastructure."
      />
      <div className="divide-y divide-border border-y border-border">
        {securityTools.map((tool, index) => (
          <motion.article
            key={tool.name}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.04, ease }}
            className="row-hover -mx-3 px-3 py-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <ProjectMark
                title={tool.name}
                description={tool.description}
                category={tool.platform}
                github={tool.sourceUrl}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-serif text-2xl text-foreground">{tool.name}</h3>
                  <p className="text-sm text-muted-foreground">{tool.platform}</p>
                </div>
                <p className="mt-2 text-sm text-foreground">{tool.tagline}</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
                <p className="mt-3 text-sm text-muted-foreground">{tool.skills.join(" · ")}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {tool.tryUrl ? (
                    <a href={tool.tryUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      <SiteIcon icon={ExternalLink} brass />
                      {tool.name === "AgentPot" || tool.name === "Lume Skill Detection" ? "Try it" : "Get skill"}
                    </a>
                  ) : null}
                  {tool.sourceUrl ? (
                    <a href={tool.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      <SiteIcon icon={Github} brass />
                      Source
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
