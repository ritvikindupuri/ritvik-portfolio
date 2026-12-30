import { CountUp } from "@/components/CountUp";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { StaggerContainer, StaggerItem } from "@/components/SectionReveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, Cloud, Code, Cpu, ExternalLink, Globe, Monitor, Server, Shield, Workflow } from "lucide-react";
import { useEffect, useState } from "react";

const initialSkillCategories = [
  { id: "programming", label: "Programming Languages", icon: Code, skills: [] as Skill[] },
  { id: "os", label: "Operating Systems", icon: Monitor, skills: [] as Skill[] },
  { id: "web", label: "Web Development", icon: Globe, skills: [] as Skill[] },
  { id: "cloud", label: "Cloud & Development", icon: Cloud, skills: [] as Skill[] },
  { id: "devops", label: "DevOps & Infrastructure", icon: Server, skills: [] as Skill[] },
  { id: "security", label: "Cybersecurity Tools", icon: Shield, skills: [] as Skill[] },
  { id: "ai", label: "AI Systems", icon: Bot, skills: [] as Skill[] },
  { id: "automation", label: "Automation & Orchestration", icon: Workflow, skills: [] as Skill[] },
];

interface ProjectLink {
  name: string;
  url: string;
}

const SECURITY_SUBCATEGORY_ORDER = [
  "Cloud & AWS Security",
  "Container & Kubernetes Security",
  "Code & Supply Chain",
  "Offensive & Pentesting",
  "Detection & Monitoring",
];

interface Skill {
  id: string;
  name: string;
  level: string;
  logo: string;
  description: string;
  link: string;
  projectLinks: ProjectLink[];
  display_order?: number;
  subcategory?: string | null;
}

function getSecurityFilterChips(skills: Skill[]) {
  const counts = new Map<string, number>();
  for (const skill of skills) {
    if (skill.subcategory) {
      counts.set(skill.subcategory, (counts.get(skill.subcategory) || 0) + 1);
    }
  }

  return [
    { id: "all", label: "All", count: skills.length },
    ...SECURITY_SUBCATEGORY_ORDER.filter((name) => counts.has(name)).map((name) => ({
      id: name,
      label: name,
      count: counts.get(name) || 0,
    })),
  ];
}

const ease = [0.22, 1, 0.36, 1] as const;

const SkillRow = ({ skill }: { skill: Skill }) => {
  return (
    <div
      data-skill-id={skill.id}
      className="row-hover -mx-3 grid gap-3 border-b border-border px-3 py-4 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-start"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center">
          {skill.logo && typeof skill.logo === "string" && skill.logo.startsWith("data:") ? (
            <img src={skill.logo} alt="" className="h-7 w-7 object-contain" />
          ) : skill.logo ? (
            <span className="text-lg leading-none">{skill.logo}</span>
          ) : null}
        </div>
        <div>
          <h3 className="font-medium text-foreground">{skill.name}</h3>
          {skill.description ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{skill.description}</p> : null}
          {skill.projectLinks && skill.projectLinks.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {skill.projectLinks.map((link, index) => (
                <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  <SiteIcon icon={ExternalLink} brass className="h-3.5 w-3.5" />
                  {link.name || "Project"}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <p className="text-sm text-muted-foreground sm:pt-0.5">{skill.level}</p>
    </div>
  );
};

export const Skills = () => {
  const [activeTab, setActiveTab] = useState("programming");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [skillCategories, setSkillCategories] = useState(initialSkillCategories);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    const onFocusSkill = (event: Event) => {
      const skillId = (event as CustomEvent<{ skillId?: string }>).detail?.skillId;
      if (!skillId) return;
      setActiveTab("security");
      setSelectedSubcategory("all");
      window.setTimeout(() => {
        const skillElement = document.querySelector(`[data-skill-id="${skillId}"]`) as HTMLElement | null;
        if (!skillElement) return;
        skillElement.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        skillElement.classList.add("ring-1", "ring-primary");
        window.setTimeout(() => {
          skillElement.classList.remove("ring-1", "ring-primary");
        }, 3000);
      }, reduceMotion ? 0 : 280);
    };

    window.addEventListener("portfolio:focus-skill", onFocusSkill);
    return () => window.removeEventListener("portfolio:focus-skill", onFocusSkill);
  }, [reduceMotion]);

  const fetchSkills = async () => {
    const { data, error } = await supabase.from("skills").select("*").order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching skills:", error);
      return;
    }

    if (data && data.length > 0) {
      const categorizedSkills = initialSkillCategories.map((cat) => ({
        ...cat,
        skills: data
          .filter((skill: { category: string }) => skill.category === cat.id)
          .map((skill: {
            id: string;
            name: string;
            level: string | null;
            icon: string | null;
            description: string | null;
            link: string | null;
            project_links: ProjectLink[] | null;
            display_order: number | null;
            subcategory: string | null;
          }) => ({
            id: skill.id,
            name: skill.name,
            level: skill.level ?? "Intermediate",
            logo: skill.icon || "",
            description: skill.description ?? "",
            link: skill.link ?? "",
            projectLinks: skill.project_links || [],
            display_order: skill.display_order,
            subcategory: skill.subcategory ?? null,
          })),
      }));
      setSkillCategories(categorizedSkills);
    }
  };

  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <section className="section-block">
      <div className="site-shell">
        <SectionHeading
          title="Skills"
          icon={Cpu}
          description={
            totalSkills > 0 ? (
              <>
                <CountUp value={totalSkills} /> tools and technologies.
              </>
            ) : undefined
          }
        />

        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            setActiveTab(value);
            setSelectedSubcategory("all");
          }}
        >
          <TabsList className="mb-2 flex h-auto w-full flex-wrap justify-start gap-x-5 gap-y-2 rounded-none border-b border-border bg-transparent p-0">
            {skillCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                data-value={category.id}
                className="inline-flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-0 py-3 text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:[&_svg]:text-primary"
              >
                <SiteIcon icon={category.icon} className="h-3.5 w-3.5" />
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {skillCategories.map((category) => {
            const visibleSkills =
              category.id === "security" && selectedSubcategory !== "all"
                ? category.skills.filter((skill) => skill.subcategory === selectedSubcategory)
                : category.skills;

            return (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                {category.id === "security" && category.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-x-4 gap-y-2 py-4" role="group" aria-label="Filter cybersecurity tools">
                    {getSecurityFilterChips(category.skills).map((chip) => {
                      const selected = selectedSubcategory === chip.id;
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setSelectedSubcategory(chip.id)}
                          className={`text-sm transition-colors ${
                            selected ? "text-foreground underline decoration-primary underline-offset-4" : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {chip.label} ({chip.count})
                        </button>
                      );
                    })}
                  </div>
                ) : null}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${category.id}-${category.id === "security" ? selectedSubcategory : "all"}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduceMotion ? 0 : 0.28, ease }}
                  >
                    <StaggerContainer>
                      {visibleSkills.map((skill) => (
                        <StaggerItem key={skill.id}>
                          <SkillRow skill={skill} />
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
};
