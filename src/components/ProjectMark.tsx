import { ProjectGlyph } from "@/components/ProjectGlyph";
import { resolveProjectIcon, type ProjectIconInput } from "@/lib/projectIcon";
import { useEffect, useRef, useState } from "react";

export const ProjectMark = (props: ProjectIconInput & { title: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const icon = resolveProjectIcon(props);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setLive(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setLive(entry.isIntersecting && !media.matches);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);

    const onMotionChange = () => {
      if (media.matches) setLive(false);
    };
    media.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="mt-1 flex h-14 w-14 shrink-0 items-center justify-center border border-border bg-card sm:h-16 sm:w-16"
    >
      <ProjectGlyph name={icon} live={live} />
    </div>
  );
};
