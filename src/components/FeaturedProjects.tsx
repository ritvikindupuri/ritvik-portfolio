import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import { supabase } from "@/integrations/supabase/client";
import { docUrlForGithub } from "@/data/projectDocs";
import { youtubeVideoId } from "@/data/projectDemos";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Github, Youtube } from "lucide-react";
import { useEffect, useState } from "react";

interface FeaturedProject {
  id: string;
  title: string;
  description: string;
  youtube_url: string;
  github_url?: string;
  technologies: string[];
  start_date?: string;
  end_date?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export const FeaturedProjects = () => {
  const [projects, setProjects] = useState<FeaturedProject[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchFeaturedProjects();
  }, []);

  const fetchFeaturedProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_featured", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching featured projects:", error);
      return;
    }

    if (data) {
      const featuredProjects: FeaturedProject[] = data.map((project) => ({
        id: project.id,
        title: project.title,
        description: project.description,
        youtube_url: project.youtube_url || "",
        github_url: project.github_url || "",
        technologies: project.technologies || [],
        start_date: project.start_date || "",
        end_date: project.end_date || "",
      }));
      setProjects(featuredProjects);
    }
  };

  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="featured-projects" className="section-block">
      <div className="site-shell">
        <SectionHeading
          title="YouTube features"
          icon={Youtube}
          description="These projects were covered on YouTube. The work itself is mine: source, write-ups, and the systems described below."
        />

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {projects.map((project, index) => {
            const docUrl = docUrlForGithub(project.github_url);
            const canEmbed = Boolean(project.youtube_url && youtubeVideoId(project.youtube_url));
            return (
              <motion.article
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.05, ease }}
                className="flex h-full flex-col overflow-hidden border border-border bg-card/30 transition-colors duration-200 hover:border-primary/40"
              >
                {canEmbed ? <YoutubeEmbed url={project.youtube_url} title={project.title} /> : null}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-serif text-2xl text-foreground">{project.title}</h3>
                    {(project.start_date || project.end_date) && (
                      <p className="text-sm text-muted-foreground">
                        {project.start_date}
                        {project.end_date ? ` to ${project.end_date}` : ""}
                      </p>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  {project.technologies.length > 0 ? (
                    <p className="mt-3 text-sm text-muted-foreground">{project.technologies.join(" · ")}</p>
                  ) : null}
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm">
                    {project.github_url ? (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-link">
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
                    {project.youtube_url && !canEmbed ? (
                      <a href={project.youtube_url} target="_blank" rel="noopener noreferrer" className="text-link">
                        <SiteIcon icon={Youtube} brass />
                        YouTube feature
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
