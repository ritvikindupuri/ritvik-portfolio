import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { supabase } from "@/integrations/supabase/client";
import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { useEffect, useState } from "react";

interface Document {
  id: string;
  title: string;
  projectName: string;
  description: string;
  fileUrl: string;
  tags: string[];
  display_order?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

export const Documentation = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [expandedDocs, setExpandedDocs] = useState<Set<string>>(new Set());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchDocumentation();
  }, []);

  const fetchDocumentation = async () => {
    const { data, error } = await supabase
      .from("documentation")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching documentation:", error);
      return;
    }

    if (data && data.length > 0) {
      const docs = data.map((doc) => ({
        id: doc.id,
        title: doc.title,
        projectName: doc.category || "General",
        description: doc.description ?? "",
        fileUrl: doc.url,
        tags: [],
        display_order: doc.display_order,
      }));
      setDocuments(docs);
    }
  };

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
        <div className="divide-y divide-border border-y border-border">
          {documents.map((doc, index) => {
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
      </div>
    </section>
  );
};
