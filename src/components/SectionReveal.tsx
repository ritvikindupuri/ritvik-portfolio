import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const ease = [0.22, 1, 0.36, 1] as const;

export const SectionReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: SectionRevealProps) => {
  const reduceMotion = useReducedMotion();

  const offset = reduceMotion
    ? { opacity: 1, x: 0, y: 0 }
    : direction === "left"
      ? { opacity: 0, x: 16 }
      : direction === "right"
        ? { opacity: 0, x: -16 }
        : direction === "down"
          ? { opacity: 0, y: -12 }
          : direction === "none"
            ? { opacity: 0 }
            : { opacity: 0, y: 16 };

  return (
    <motion.div
      className={className}
      initial={offset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerContainer = ({
  children,
  className = "",
  staggerDelay = 0.06,
}: StaggerContainerProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: { opacity: reduceMotion ? 1 : 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: reduceMotion ? 0 : staggerDelay,
            delayChildren: reduceMotion ? 0 : 0.04,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export const StaggerItem = ({ children, className = "" }: StaggerItemProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduceMotion ? 0 : 0.4,
            ease,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};
