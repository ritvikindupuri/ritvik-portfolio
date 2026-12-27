import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ProjectDemo, youtubeEmbedUrl } from "@/data/projectDemos";
import { ExternalLink } from "lucide-react";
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
        className="w-[calc(100vw-1.25rem)] max-w-4xl gap-0 overflow-hidden border-primary/30 bg-card p-0 shadow-glow sm:rounded-2xl [&>button]:right-3 [&>button]:top-3 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-lg [&>button]:bg-background/80 [&>button]:opacity-100 [&>button]:ring-offset-0"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <DialogHeader className="space-y-1 border-b border-primary/20 px-4 py-4 pr-12 text-left sm:px-6">
          <DialogTitle className="text-lg font-bold text-foreground sm:text-xl">{title} demo</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Watch the {title} project demo.
          </DialogDescription>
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
              {demo?.poster && (
                <img
                  src={demo.poster}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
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
          <div className="border-t border-primary/20 px-4 py-3 sm:px-6">
            <a
              href={demo.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              Watch on YouTube
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
