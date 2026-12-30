import { useVisitorTracker } from "@/components/VisitorTrackerProvider";
import { ReactNode, useEffect, useRef } from "react";

interface SectionViewTrackerProps {
  name: string;
  children: ReactNode;
  id?: string;
  className?: string;
}

export const SectionViewTracker = ({ name, children, id, className }: SectionViewTrackerProps) => {
  const { trackSectionView, trackActivity } = useVisitorTracker();
  const hasTrackedRef = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const entryTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!hasTrackedRef.current) {
              hasTrackedRef.current = true;
              trackSectionView(name);
            }
            entryTimeRef.current = Date.now();
          } else if (entryTimeRef.current !== null) {
            const durationMs = Date.now() - entryTimeRef.current;
            const durationSeconds = Math.round(durationMs / 1000);
            if (durationSeconds >= 2) {
              trackActivity("section_duration", {
                section: name,
                duration_seconds: durationSeconds,
                duration_ms: durationMs,
              });
            }
            entryTimeRef.current = null;
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(sectionRef.current);

    return () => {
      if (entryTimeRef.current !== null) {
        const durationMs = Date.now() - entryTimeRef.current;
        const durationSeconds = Math.round(durationMs / 1000);
        if (durationSeconds >= 2) {
          trackActivity("section_duration", {
            section: name,
            duration_seconds: durationSeconds,
            duration_ms: durationMs,
          });
        }
      }
      observer.disconnect();
    };
  }, [name, trackSectionView, trackActivity]);

  return (
    <div ref={sectionRef} id={id} className={className}>
      {children}
    </div>
  );
};
