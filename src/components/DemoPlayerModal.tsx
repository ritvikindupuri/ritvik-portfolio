import { SiteIcon } from "@/components/SiteIcon";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ProjectDemo, youtubeEmbedUrl } from "@/data/projectDemos";
import { Youtube } from "lucide-react";
import { useEffect, useRef } from "react";

interface DemoPlayerModalProps {
  open: boolean;
  title: string;
  demo: ProjectDemo | null;
  onOpenChange: (open: boolean) => void;
}

export const DemoPlayerModal = ({ open, title, demo, onOpenChange }: DemoPlayerModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const embedUrl = demo?.youtubeUrl ? youtubeEmbedUrl(demo.youtubeUrl) : undefined;

  const stopPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
  };

  useEffect(() => {
    if (!open) stopPlayback();
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) stopPlayback();
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="w-[calc(100vw-1.25rem)] max-w-4xl gap-0 overflow-hidden border-border bg-card p-0 sm:rounded-md"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <DialogHeader className="space-y-1 border-b border-border px-4 py-4 pr-12 text-left sm:px-6">
          <DialogTitle className="font-serif text-xl font-medium text-foreground">{title} demo</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">Watch the {title} project demo.</DialogDescription>
        </DialogHeader>

        <div className="relative aspect-video w-full bg-black">
          {open && demo?.videoSrc && (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full bg-black"
              src={demo.videoSrc}
              poster={demo.poster}
              controls
              playsInline
              autoPlay
              preload="auto"
            >
              Your browser does not support embedded videos.
            </video>
          )}
          {open && embedUrl && (
            <>
              {demo?.poster && <img src={demo.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
              <iframe
                src={embedUrl}
                title={`${title} demo video`}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </>
          )}
        </div>
        {open && demo?.youtubeUrl && (
          <div className="border-t border-border px-4 py-3 sm:px-6">
            <a href={demo.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
              <SiteIcon icon={Youtube} brass />
              Watch on YouTube
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
