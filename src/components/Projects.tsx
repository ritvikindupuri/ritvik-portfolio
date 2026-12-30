import purdueLogo from "@/assets/purdue-logo.svg";
import { DemoPlayerModal } from "@/components/DemoPlayerModal";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { StaggerContainer, StaggerItem } from "@/components/SectionReveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useVisitorTracker } from "@/components/VisitorTrackerProvider";
import { demoForGithub, ProjectDemo } from "@/data/projectDemos";
import { docUrlForGithub } from "@/data/projectDocs";
import { supabase } from "@/integrations/supabase/client";
import { projectVisual } from "@/lib/projectVisual";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, Cloud, Container, FileText, FolderKanban, Github, Network, Play, Shield } from "lucide-react";
import { useEffect, useState } from "react";

export const PROJECT_CATEGORIES = [
  { id: "security", label: "Security Engineering", icon: Shield },
  { id: "network", label: "Network Security", icon: Network },
  { id: "cloud", label: "Cloud Security & Reliability", icon: Cloud },
  { id: "devsecops", label: "Container & Kubernetes Security", icon: Container },
  { id: "ai", label: "Agentic Cybersecurity", icon: Bot },
];

interface Project {
  id?: string;
  title: string;
  type: string;
  startMonth: string;
  endMonth: string;
  skills: string[];
  github: string;
  description: string;
  imageUrl?: string;
  display_order?: number;
}

interface SortableProjectProps {
  project: Project;
  onProjectClick: (name: string, url?: string) => void;
  onWatchDemo: (project: Project, demo: ProjectDemo) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const SortableProject = ({ project, onProjectClick, onWatchDemo }: SortableProjectProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const shouldShowMore = project.description.length > 180;
  const displayDescription = isExpanded ? project.description : project.description.slice(0, 180);
  const demo = demoForGithub(project.github);
  const docUrl = docUrlForGithub(project.github);
  const visual = projectVisual(project.title, project.github, project.imageUrl);

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease }}
      className="row-hover -mx-3 border-b border-border px-3 py-7 pb-10 last:border-b-0 sm:pb-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {visual ? (
          <div
            className={`mt-1 flex h-[4.5rem] w-[7.25rem] shrink-0 items-center justify-center overflow-hidden border border-border bg-card ${
              visual.kind === "logo" ? "p-2" : ""
            }`}
          >
            <img
              src={visual.src}
              alt=""
              className={visual.kind === "logo" ? "h-10 w-10 object-contain" : "h-full w-full object-cover"}
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl text-foreground">{project.title}</h3>
            {project.type === "Purdue" ? <img src={purdueLogo} alt="Purdue University" className="h-7 w-7" /> : null}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {project.startMonth}
            {project.endMonth ? ` to ${project.endMonth}` : ""}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {displayDescription}
            {shouldShowMore && !isExpanded ? "..." : ""}
          </p>
          {shouldShowMore ? (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 text-sm text-primary hover:underline"
            >
              {isExpanded ? "Show less" : "Read more"}
            </button>
          ) : null}
          {project.skills.length > 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">{project.skills.join(" · ")}</p>
          ) : null}
          {(demo || project.github || docUrl) && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {demo ? (
                <button type="button" onClick={() => onWatchDemo(project, demo)} className="text-link">
                  <SiteIcon icon={Play} brass />
                  Watch demo
                </button>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onProjectClick(project.title, project.github)}
                  className="text-link"
                >
                  <SiteIcon icon={Github} brass />
                  Source
                </a>
              ) : null}
              {docUrl ? (
                <a href={docUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  <SiteIcon icon={FileText} brass />
                  Documentation
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const emptyProjects: Record<string, Project[]> = {
  security: [],
  network: [],
  cloud: [],
  devsecops: [],
  ai: [],
};

export const Projects = () => {
  const { trackProjectClick } = useVisitorTracker();
  const [activeTab, setActiveTab] = useState("security");
  const [projects, setProjects] = useState(emptyProjects);
  const [activeDemo, setActiveDemo] = useState<{ title: string; demo: ProjectDemo } | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .or("is_featured.is.null,is_featured.eq.false")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching projects:", error);
      return;
    }

    if (data && data.length > 0) {
      const categorizedProjects: Record<string, Project[]> = {
        security: [],
        network: [],
        cloud: [],
        devsecops: [],
        ai: [],
      };

      data.forEach((project) => {
        const proj: Project = {
          id: project.id,
          title: project.title,
          type: "Personal",
          startMonth: project.start_date || "",
          endMonth: project.end_date || "",
          skills: project.technologies || [],
          github: project.github_url || "",
          description: project.description,
          imageUrl: project.image_url || "",
          display_order: project.display_order || 0,
        };

        const rawCategory = (project.category || "security").toLowerCase().trim();
        if (rawCategory === "security") {
          categorizedProjects.security.push(proj);
        } else if (
          rawCategory === "network" ||
          rawCategory === "network-security" ||
          rawCategory === "network security"
        ) {
          categorizedProjects.network.push(proj);
        } else if (rawCategory === "cloud") {
          categorizedProjects.cloud.push(proj);
        } else if (
          rawCategory === "devsecops" ||
          rawCategory === "devops" ||
          rawCategory === "cloud-infra" ||
          rawCategory === "infrastructure" ||
          rawCategory === "cloud infrastructure & devsecops" ||
          rawCategory === "container & kubernetes security"
        ) {
          categorizedProjects.devsecops.push(proj);
        } else if (rawCategory === "ai") {
          categorizedProjects.ai.push(proj);
        } else if (rawCategory === "open_source" || rawCategory === "open-source") {
          return;
        } else {
          categorizedProjects.security.push(proj);
        }
      });

      setProjects(categorizedProjects);
    }
  };

  return (
    <section id="projects" className="section-block">
      <div className="site-shell">
        <SectionHeading title="Projects" icon={FolderKanban} />

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-2 flex h-auto w-full flex-wrap justify-start gap-x-5 gap-y-2 rounded-none border-b border-border bg-transparent p-0">
            {PROJECT_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="inline-flex items-center gap-2 rounded-none border-b-2 border-transparent bg-transparent px-0 py-3 text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:[&_svg]:text-primary"
              >
                <SiteIcon icon={category.icon} className="h-3.5 w-3.5" />
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {PROJECT_CATEGORIES.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={category.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, ease }}
                >
                  {projects[category.id].filter((project) => project.id).length === 0 ? (
                    <p className="py-8 text-sm text-muted-foreground">No projects in this category yet.</p>
                  ) : (
                    <StaggerContainer>
                      {projects[category.id]
                        .filter((project) => project.id)
                        .map((project) => (
                          <StaggerItem key={project.id}>
                            <SortableProject
                              project={project}
                              onProjectClick={trackProjectClick}
                              onWatchDemo={(selected, demo) => {
                                setActiveDemo({ title: selected.title, demo });
                                setDemoOpen(true);
                              }}
                            />
                          </StaggerItem>
                        ))}
                    </StaggerContainer>
                  )}
                </motion.div>
              </AnimatePresence>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <DemoPlayerModal
        open={demoOpen}
        title={activeDemo?.title ?? "Project"}
        demo={activeDemo?.demo ?? null}
        onOpenChange={setDemoOpen}
      />
    </section>
  );
};
