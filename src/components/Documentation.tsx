import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { githubUrlsForDoc } from "@/data/projectDocs";
import { supabase } from "@/integrations/supabase/client";
import { categoryFromKeywords, normalizeProjectCategory, PROJECT_CATEGORIES, type ProjectCategoryId } from "@/lib/projectCategories";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

interface Document {
  id: string;
  title: string;
  projectName: string;
  description: string;
  fileUrl: string;
  category: ProjectCategoryId;
  display_order?: number;
}

interface ProjectRef {
  title: string;
  category: string | null;
  github_url: string | null;
}

const ease = [0.22, 1, 0.36, 1] as const;

function linkedProject(doc: { title: string; category: string | null; url: string }, projects: ProjectRef[]) {
  const githubs = githubUrlsForDoc(doc.url).map((url) => url.replace(/\/$/, ""));
  const byGithub = projects.find((project) => githubs.includes((project.github_url || "").replace(/\/$/, "")));
  if (byGithub) return byGithub;

  const haystack = `${doc.title} ${doc.category || ""}`.toLowerCase();
  return projects.find((project) => {
    const token = project.title.split(":")[0].trim().toLowerCase();
    return token.length > 2 && haystack.includes(token);
  });
}

function resolveDocCategory(
  doc: { title: string; description: string; category: string | null; url: string; project_category?: string | null },
  projects: ProjectRef[],
): ProjectCategoryId {
  const linked = linkedProject(doc, projects);
  const fromProject = normalizeProjectCategory(linked?.category);
  if (fromProject) return fromProject;

  const explicit = normalizeProjectCategory(doc.project_category) ?? normalizeProjectCategory(doc.category);
  if (explicit) return explicit;

  return categoryFromKeywords(`${doc.title} ${doc.description} ${doc.category || ""} ${doc.url}`);
}

export const Documentation = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [expandedDocs, setExpandedDocs] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<ProjectCategoryId>("security");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchDocumentation();
  }, []);

  const fetchDocumentation = async () => {
    const [{ data, error }, projectsResult] = await Promise.all([
      supabase.from("documentation").select("*").order("display_order", { ascending: true }),
      supabase.from("projects").select("title, category, github_url"),
    ]);

    if (error) {
      console.error("Error fetching documentation:", error);
      return;
    }

    const projects = (projectsResult.data || []) as ProjectRef[];

    if (data && data.length > 0) {
      const docs = data.map((doc) => ({
        id: doc.id,
        title: doc.title,
        projectName: doc.category || "General",
        description: doc.description ?? "",
        fileUrl: doc.url,
        category: resolveDocCategory(
          {
            title: doc.title,
            description: doc.description ?? "",
            category: doc.category,
            url: doc.url,
            project_category: (doc as { project_category?: string | null }).project_category,
          },
          projects,
        ),
        display_order: doc.display_order,
      }));
      setDocuments(docs);
      const first = PROJECT_CATEGORIES.find((category) => docs.some((item) => item.category === category.id));
      if (first) setActiveTab(first.id);
    }
  };

  const visibleCategories = useMemo(
    () => PROJECT_CATEGORIES.filter((category) => documents.some((doc) => doc.category === category.id)),
    [documents],
  );

  const toggleExpanded = (docId: string) => {
    setExpandedDocs((prev) => {
      const next = new Set(prev);
      if (next.has(docId)) next.delete(docId);
      else next.add(docId);
      return next;
    });
  };

  return (
    <section className="section-block">
      <div className="site-shell">
        <SectionHeading title="Technical documentation" icon={FileText} description="Write-ups for selected projects." />
        {visibleCategories.length > 0 ? (
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ProjectCategoryId)}>
            <TabsList className="mb-2 flex h-auto w-full flex-wrap justify-start gap-x-4 gap-y-2 rounded-none border-b border-border bg-transparent p-0 md:flex-nowrap md:gap-x-3 md:overflow-x-auto lg:gap-x-4">
              {visibleCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-none border-b-2 border-transparent bg-transparent px-0 py-3 text-[13px] text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none data-[state=active]:[&_svg]:text-primary md:gap-2 md:text-sm"
                >
                  <SiteIcon icon={category.icon} className="h-3.5 w-3.5" />
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {visibleCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.32, ease }}
                  >
                    <div className="divide-y divide-border border-b border-border">
                      {documents
                        .filter((doc) => doc.category === category.id)
                        .map((doc, index) => {
                          const expanded = expandedDocs.has(doc.id);
                          const truncated = doc.description.length > 220 ? `${doc.description.substring(0, 220)}...` : doc.description;
                          return (
                            <motion.article
                              key={doc.id}
                              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.03, 0.15), ease }}
                              whileHover={reduceMotion ? undefined : { y: -1 }}
                              className="row-hover -mx-3 px-3 py-5"
                            >
                              <h3 className="font-medium text-foreground">{doc.title}</h3>
                              <p className="mt-1 text-sm text-muted-foreground">{doc.projectName}</p>
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{expanded ? doc.description : truncated}</p>
                              {doc.description.length > 220 ? (
                                <button type="button" onClick={() => toggleExpanded(doc.id)} className="mt-2 text-sm text-primary hover:underline">
                                  {expanded ? "Show less" : "Read more"}
                                </button>
                              ) : null}
                              <div className="mt-3">
                                <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
                                  <SiteIcon icon={FileText} brass />
                                  View documentation
                                </a>
                              </div>
                            </motion.article>
                          );
                        })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            ))}
          </Tabs>
        ) : null}
      </div>
    </section>
  );
};
