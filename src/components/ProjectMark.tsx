import { ProjectGlyph } from "@/components/ProjectGlyph";
import { projectIconSeed, resolveProjectIcon, type ProjectIconInput } from "@/lib/projectIcon";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export const ProjectMark = (props: ProjectIconInput & { title: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const icon = resolveProjectIcon(props);
  const seed = projectIconSeed(props);
  const loop = 3.2 + (seed % 25) / 10;
  const phase = (seed % 17) / 10;
  const driftX = ((seed >> 3) % 5) * 0.28 - 0.5;
  const driftY = ((seed >> 6) % 5) * 0.24 - 0.4;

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
      className={`project-mark ${live ? "is-live" : ""}`}
      style={
        {
          "--loop": `${loop}s`,
          "--phase": `${phase}s`,
          "--px": `${driftX}px`,
          "--py": `${driftY}px`,
        } as CSSProperties
      }
    >
      <ProjectGlyph name={icon} seed={seed} live={live} />
    </div>
  );
};
