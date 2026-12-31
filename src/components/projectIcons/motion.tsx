import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export type IconMotion = {
  play: boolean;
  hover: boolean;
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
  strokeWidth = ink.strokeWidth,
}: {
  d: string;
  play: boolean;
  delay?: number;
  strokeWidth?: number;
}) {
  const reduce = useIconReduce();
  const drawn = reduce || !play;
  return (
    <motion.path
      d={d}
      {...ink}
      strokeWidth={strokeWidth}
      initial={drawn ? false : { pathLength: 0, opacity: 0.15 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, delay, ease: "easeOut" }}
    />
  );
}

export function Beat({
  play,
  hover,
  hoverMotion,
  idleMotion,
  children,
}: IconMotion & {
  hoverMotion: Record<string, number[] | number>;
  idleMotion: Record<string, number[] | number>;
  children: ReactNode;
}) {
  const reduce = useIconReduce();
  const looping = play && !reduce;
  return (
    <motion.g
      initial={false}
      animate={looping ? (hover ? hoverMotion : idleMotion) : undefined}
      transition={
        looping
          ? {
              duration: hover ? 1.7 : 2.35,
              repeat: Infinity,
              repeatDelay: hover ? 0.5 : 0.9,
              ease: "easeInOut",
            }
          : { duration: 0 }
      }
    >
      {children}
    </motion.g>
  );
}

export function Loop({
  play,
  hover,
  animate,
  rest,
  times,
  children,
}: IconMotion & {
  animate: Record<string, number[]>;
  rest: Record<string, number>;
  times: number[];
  children: ReactNode;
}) {
  const reduce = useIconReduce();
  const looping = play && !reduce;
  return (
    <motion.g
      initial={false}
      animate={looping ? animate : rest}
      transition={
        looping
          ? {
              duration: hover ? 2.45 : 3.35,
              times,
              repeat: Infinity,
              repeatDelay: hover ? 0.4 : 0.55,
              ease: "easeInOut",
            }
          : { duration: 0 }
      }
    >
      {children}
    </motion.g>
  );
}

export function Trace({
  play,
  hover,
  d,
  times,
  pathLength,
  rest = 1,
}: IconMotion & {
  d: string;
  times: number[];
  pathLength: number[];
  rest?: number;
}) {
  const reduce = useIconReduce();
  const looping = play && !reduce;
  return (
    <motion.path
      d={d}
      {...ink}
      initial={false}
      animate={looping ? { pathLength } : { pathLength: rest }}
      transition={
        looping
          ? {
              duration: hover ? 2.45 : 3.35,
              times,
              repeat: Infinity,
              repeatDelay: hover ? 0.4 : 0.55,
              ease: "easeInOut",
            }
          : { duration: 0 }
      }
    />
  );
}

export function IconSvg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" className="project-glyph" aria-hidden>
      {children}
    </svg>
  );
}
