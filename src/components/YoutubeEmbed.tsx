import { youtubeNocookieEmbedUrl, youtubeThumbnailUrl } from "@/data/projectDemos";
import { Play } from "lucide-react";
import { useState } from "react";

export const YoutubeEmbed = ({ url, title }: { url: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  const embedUrl = youtubeNocookieEmbedUrl(url, true);
  const thumbnailUrl = youtubeThumbnailUrl(url);

  if (!embedUrl) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {playing ? (
        <iframe
          src={embedUrl}
          title={`${title} video`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${title}`}
        >
          {thumbnailUrl ? (
            <img src={thumbnailUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : null}
          <span className="absolute inset-0 bg-background/25 transition-colors group-hover:bg-background/10" />
          <span className="relative flex h-12 w-12 items-center justify-center border border-primary/70 bg-background/80 text-primary">
            <Play className="h-5 w-5 fill-current" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
};
