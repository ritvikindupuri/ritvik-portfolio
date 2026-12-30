import ArchitectureFlow from "@/components/ArchitectureFlow";
import ProjectLogo from "@/components/ProjectLogo";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { getArchitectureFlow } from "@/data/agenticArchitectureFlows";
import { agenticProjectDetails } from "@/data/agenticProjectDetails";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, FileText, Github, Play } from "lucide-react";
import { useEffect, useState } from "react";

interface LLMProject {
  id: string;
  title: string;
  description: string;
  project_type: string | null;
  llm_provider: string | null;
  use_case: string | null;
  technologies: string[];
  github_url: string | null;
  demo_url: string | null;
  documentation_url: string | null;
  display_order: number;
}

const LOGO_BY_KEYWORD: Array<[string, string]> = [
  ["cloudpilot", "/project-logos/cloudpilot.png"],
  ["strata", "/project-logos/strata.png"],
  ["cirrus", "/project-logos/cirrus.png"],
  ["aegis", "/project-logos/aegis.png?v=3"],
  ["threatlens", "/project-logos/threatlens.png"],
  ["aether", "/project-logos/aether.png"],
  ["spectra", "/project-logos/spectra.png"],
  ["containment", "/project-logos/containment.png"],
  ["karma", "/project-logos/karma.png"],
  ["chaff", "/project-logos/chaff.png"],
  ["traceveil", "/project-logos/traceveil.png"],
];

const logoForTitle = (title: string) => {
  const lower = title.toLowerCase();
  return LOGO_BY_KEYWORD.find(([keyword]) => lower.includes(keyword))?.[1];
};

const ease = [0.22, 1, 0.36, 1] as const;

export const LLMShowcase = () => {
  const [projects, setProjects] = useState<LLMProject[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<LLMProject | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const categories = ["all", ...new Set(projects.map((p) => p.project_type).filter(Boolean))] as string[];
  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((p) => p.project_type === selectedCategory);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase.from("llm_projects").select("*").order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching LLM projects:", error);
      return;
    }

    if (data) {
      const filteredData = data.filter(
        (p) => p.id !== "nvgfgoykyeouwrksszpb" && p.title !== "Semantic RAG Portfolio Chatbot",
      );

      setProjects(
        filteredData.map((p) => ({
          ...p,
          technologies: p.technologies || [],
        })),
      );
    }
  };

  return (
    <div>
      <SectionHeading
        title="Agentic security systems"
        icon={Bot}
        description="Agents for cloud security, detection, and red teaming. Open a project for architecture and write-up details."
      />

      {categories.length > 2 ? (
        <div className="mb-2 flex flex-wrap gap-x-4 gap-y-2 border-b border-border pb-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`text-sm transition-colors ${
                selectedCategory === category
                  ? "text-foreground underline decoration-primary underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category === "all" ? "All" : category}
            </button>
          ))}
        </div>
      ) : null}

      <div className="divide-y divide-border border-b border-border">
        {filteredProjects.map((project, index) => {
          const logo = logoForTitle(project.title);
          return (
            <motion.button
              key={project.id}
              type="button"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.03, 0.18), ease }}
              onClick={() => {
                setSelectedProject(project);
                setIsSheetOpen(true);
              }}
              className="flex w-full items-start gap-4 py-5 text-left transition-colors hover:bg-accent/40"
            >
              {logo ? (
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-card p-1">
                  <ProjectLogo src={logo} className="h-8 w-8" />
                </span>
              ) : null}
              <span className="min-w-0">
                <span className="block font-serif text-xl text-foreground">{project.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{project.description}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      {selectedProject ? (
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetContent className="w-full overflow-y-auto border-border bg-background p-6 sm:max-w-2xl sm:p-8">
            <SheetHeader>
              <SheetTitle className="pr-8 text-left font-serif text-2xl font-medium">{selectedProject.title}</SheetTitle>
              <SheetDescription className="pt-3 text-left text-sm leading-relaxed text-muted-foreground">
                {selectedProject.description}
              </SheetDescription>
            </SheetHeader>

            {agenticProjectDetails[selectedProject.title] ? (
              <div className="space-y-8 pt-6 text-left">
                <div>
                  <h4 className="text-sm font-medium text-foreground">Key features</h4>
                  <ul className="mt-3 space-y-2">
                    {agenticProjectDetails[selectedProject.title].keyFeatures.map((feature, idx) => (
                      <li key={idx} className="text-sm leading-relaxed text-muted-foreground">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">Architecture</h4>
                  {(() => {
                    const flow = getArchitectureFlow(selectedProject.title);
                    return flow ? (
                      <>
                        <div className="mt-3">
                          <ArchitectureFlow nodes={flow} color="hsl(36 42% 58%)" />
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {agenticProjectDetails[selectedProject.title].architecture}
                        </p>
                      </>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {agenticProjectDetails[selectedProject.title].architecture}
                      </p>
                    );
                  })()}
                </div>
              </div>
            ) : null}

            <div className="space-y-6 py-8">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                {selectedProject.project_type ? <span>{selectedProject.project_type}</span> : null}
                {selectedProject.llm_provider ? <span>{selectedProject.llm_provider}</span> : null}
              </div>
              {selectedProject.use_case ? (
                <div>
                  <h4 className="text-sm font-medium text-foreground">Use case</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{selectedProject.use_case}</p>
                </div>
              ) : null}
              {selectedProject.technologies.length > 0 ? (
                <p className="text-sm text-muted-foreground">{selectedProject.technologies.join(" · ")}</p>
              ) : null}
              {(selectedProject.github_url || selectedProject.demo_url || selectedProject.documentation_url) && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm">
                  {selectedProject.github_url ? (
                    <a href={selectedProject.github_url} target="_blank" rel="noopener noreferrer" className="text-link">
                      <SiteIcon icon={Github} brass />
                      Source
                    </a>
                  ) : null}
                  {selectedProject.demo_url ? (
                    <a href={selectedProject.demo_url} target="_blank" rel="noopener noreferrer" className="text-link">
                      <SiteIcon icon={Play} brass />
                      Live demo
                    </a>
                  ) : null}
                  {selectedProject.documentation_url ? (
                    <a href={selectedProject.documentation_url} target="_blank" rel="noopener noreferrer" className="text-link">
                      <SiteIcon icon={FileText} brass />
                      Documentation
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      ) : null}
    </div>
  );
};
