import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export type IconMotion = {
  play: boolean;
  hover: boolean;
  idle: number;
};

export const ink = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.85,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function useIconReduce() {
  return Boolean(useReducedMotion());
}

export function DrawPath({
  d,
  play,
  delay = 0,
}: {
  d: string;
  play: boolean;
  delay?: number;
}) {
  const reduce = useIconReduce();
  const drawn = reduce || !play;
  return (
    <motion.path
      d={d}
      {...ink}
      initial={drawn ? false : { pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, delay, ease: "easeOut" }}
    />
  );
}

export function Beat({
  play,
  hover,
  idle,
  hoverMotion,
  idleMotion,
  children,
}: IconMotion & {
  hoverMotion: Record<string, number[] | number>;
  idleMotion: Record<string, number[] | number>;
  children: ReactNode;
}) {
  const reduce = useIconReduce();
  const active = play && !reduce && (hover || idle > 0);
  return (
    <motion.g
      key={hover ? `hover-${idle}` : `idle-${idle}`}
      initial={false}
      animate={active ? (hover ? hoverMotion : idleMotion) : undefined}
      transition={{ duration: hover ? 0.42 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.g>
  );
}

export function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" className="project-glyph" aria-hidden>
      {children}
    </svg>
  );
}
