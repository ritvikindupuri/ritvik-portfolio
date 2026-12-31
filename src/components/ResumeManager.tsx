import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useVisitorTracker } from "@/components/VisitorTrackerProvider";
import { supabase } from "@/integrations/supabase/client";
import { SiteIcon } from "@/components/SiteIcon";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Resume {
  id: string;
  name: string;
  file_url: string;
  is_primary: boolean;
  display_order: number;
  created_at: string;
}

export const ResumeManager = () => {
  const { trackResumeView, trackResumeDownload } = useVisitorTracker();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data, error } = await supabase.from("resumes").select("*").order("display_order", { ascending: true });

      if (error) throw error;
      setResumes(data || []);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    } finally {
      setLoading(false);
    }
  };

  const trackResumeEvent = async (eventType: "view" | "download") => {
    try {
      const { error } = await supabase.functions.invoke("log-visitor-activity", {
        body: {
          kind: "resume_analytics",
          event_type: eventType,
          user_agent: navigator.userAgent,
          referrer: document.referrer || null,
        },
      });
      if (error) {
        await supabase.from("resume_analytics").insert({
          event_type: eventType,
          user_agent: navigator.userAgent,
          referrer: document.referrer || null,
        });
      }
    } catch (error) {
      console.error("Failed to track resume event:", error);
    }
  };

  const handleDownload = async (resume: Resume) => {
    trackResumeEvent("download");
    trackResumeDownload(resume.name);
    try {
      const response = await fetch(resume.file_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${resume.name}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Resume downloaded!");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download. Try opening in new tab.");
    }
  };

  const handleView = (resume: Resume) => {
    trackResumeEvent("view");
    trackResumeView(resume.name);
    setSelectedResume(resume);
    setShowViewDialog(true);
  };

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading resumes...</p>;
  }

  if (resumes.length === 0) {
    return null;
  }

  return (
    <>
      <div className="divide-y divide-border border-y border-border">
        <AnimatePresence>
          {resumes.map((resume) => (
            <motion.div
              key={resume.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              className="row-hover -mx-3 flex flex-col gap-3 px-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-foreground">{resume.name}</p>
                {resume.is_primary ? <p className="text-sm text-muted-foreground">Primary</p> : null}
              </div>
              <div className="flex gap-4 text-sm">
                <button type="button" onClick={() => handleView(resume)} className="text-link">
                  <SiteIcon icon={Eye} brass />
                  View
                </button>
                <button type="button" onClick={() => handleDownload(resume)} className="text-link">
                  <SiteIcon icon={Download} brass />
                  Download
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="h-[85vh] max-w-4xl border-border bg-background">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-medium">{selectedResume?.name}</DialogTitle>
          </DialogHeader>
          <div className="h-full min-h-0 flex-1">
            {selectedResume ? (
              <>
                <iframe
                  src={selectedResume.file_url}
                  className="h-[calc(85vh-120px)] w-full border border-border"
                  title={selectedResume.name}
                />
                <div className="mt-4 flex justify-end gap-3">
                  <a
                    href={selectedResume.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm hover:bg-accent"
                  >
                    Open in new tab
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDownload(selectedResume)}
                    className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    Download
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
