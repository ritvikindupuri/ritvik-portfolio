import { ProjectGlyph } from "@/components/ProjectGlyph";
import { resolveProjectIcon, type ProjectIconInput } from "@/lib/projectIcon";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const ProjectMark = (props: ProjectIconInput & { title: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [play, setPlay] = useState(false);
  const [hover, setHover] = useState(false);
  const [idle, setIdle] = useState(0);
  const icon = resolveProjectIcon(props);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) {
      setPlay(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPlay(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduce]);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduce) return;
    const host = node.closest("article, button") ?? node;
    const enter = () => setHover(true);
    const leave = () => setHover(false);
    host.addEventListener("mouseenter", enter);
    host.addEventListener("mouseleave", leave);
    return () => {
      host.removeEventListener("mouseenter", enter);
      host.removeEventListener("mouseleave", leave);
    };
  }, [reduce]);

  useEffect(() => {
    if (!play || reduce) return;
    const timer = window.setInterval(() => setIdle((value) => value + 1), 4200);
    return () => window.clearInterval(timer);
  }, [play, reduce]);

  return (
    <div ref={ref} className="project-mark">
      <ProjectGlyph key={play ? "play" : "static"} name={icon} play={play && !reduce} hover={hover} idle={idle} />
    </div>
  );
};
