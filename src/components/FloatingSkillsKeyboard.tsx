import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { supabase } from "@/integrations/supabase/client";
import { skillLogoClass, skillLogoSrc } from "@/lib/skillLogo";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

interface Skill {
  id: string;
  name: string;
  icon: string | null;
  display_order: number | null;
}

const createKeycapSound = () => {
  const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) {
    return {
      playHover: () => undefined,
      playClick: () => undefined,
    };
  }

  const audioContext = new AudioContextClass();

  return {
    playHover: () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.05);

      gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.05);
    },
    playClick: () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.08);

      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.08);
    },
  };
};

let keycapSound: ReturnType<typeof createKeycapSound> | null = null;
const getKeycapSound = () => {
  if (!keycapSound) {
    keycapSound = createKeycapSound();
  }
  return keycapSound;
};

interface KeycapProps {
  skill: Skill;
  index: number;
  onClick: () => void;
  reduceMotion: boolean;
}

const Keycap = ({ skill, index, onClick, reduceMotion }: KeycapProps) => {
  const hasPlayedHoverSound = useRef(false);
  const logo = skillLogoSrc(skill.name, skill.icon || "");

  const handleMouseEnter = useCallback(() => {
    if (!hasPlayedHoverSound.current) {
      hasPlayedHoverSound.current = true;
      try {
        getKeycapSound().playHover();
      } catch {
        // Audio context may not be available
      }
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    hasPlayedHoverSound.current = false;
  }, []);

  const handleClick = useCallback(() => {
    try {
      getKeycapSound().playClick();
    } catch {
      // Audio context may not be available
    }
    onClick();
  }, [onClick]);

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.button
            type="button"
            aria-label={skill.name}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative touch-none focus:outline-none"
            style={{ transformStyle: "preserve-3d" }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 0 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              delay: reduceMotion ? 0 : index * 0.03,
              y: { type: "spring", stiffness: 400, damping: 15 },
            }}
            whileHover={reduceMotion ? undefined : { y: -3, transition: { duration: 0.1, ease: "easeOut" } }}
            whileTap={reduceMotion ? undefined : { y: 6, scale: 0.94, transition: { duration: 0.04, ease: "easeIn" } }}
          >
            <div className="relative" style={{ transformStyle: "preserve-3d", transform: "translateZ(0px)" }}>
              <div
                className="absolute inset-0 rounded-[5px] border border-border"
                style={{
                  transform: "translateZ(-10px)",
                  background: "hsl(28 10% 7%)",
                }}
              />

              <div
                className="absolute left-0 right-0"
                style={{
                  height: "10px",
                  bottom: "0",
                  transformOrigin: "bottom",
                  transform: "rotateX(-90deg)",
                  borderRadius: "0 0 5px 5px",
                  background: "hsl(28 9% 12%)",
                  borderTop: "1px solid hsl(30 8% 22%)",
                }}
              />

              <div
                className="absolute top-0 bottom-0"
                style={{
                  width: "10px",
                  right: "0",
                  transformOrigin: "right",
                  transform: "rotateY(90deg)",
                  borderRadius: "0 5px 5px 0",
                  background: "hsl(28 8% 11%)",
                }}
              />

              <div
                className="absolute top-0 bottom-0"
                style={{
                  width: "10px",
                  left: "0",
                  transformOrigin: "left",
                  transform: "rotateY(-90deg)",
                  borderRadius: "5px 0 0 5px",
                  background: "hsl(28 9% 14%)",
                }}
              />

              <div
                className="absolute left-0 right-0"
                style={{
                  height: "10px",
                  top: "0",
                  transformOrigin: "top",
                  transform: "rotateX(90deg)",
                  borderRadius: "5px 5px 0 0",
                  background: "hsl(28 8% 13%)",
                }}
              />

              <div className="relative flex h-9 w-9 items-center justify-center rounded-[5px] border border-border bg-card transition-colors duration-150 group-hover:border-primary/70 group-focus-visible:border-primary sm:h-11 sm:w-11">
                {logo ? (
                  <img
                    src={logo}
                    alt=""
                    className={skillLogoClass(
                      skill.name,
                      "relative z-10 h-5 w-5 object-contain opacity-90 transition-opacity group-hover:opacity-100 sm:h-7 sm:w-7",
                    )}
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) fallback.classList.remove("hidden");
                    }}
                  />
                ) : null}
                <span className={`relative z-10 text-[10px] font-medium text-primary sm:text-xs ${logo ? "hidden" : ""}`}>
                  {skill.name.slice(0, 2).toUpperCase()}
                </span>
              </div>
            </div>
          </motion.button>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={8} className="border-border bg-card px-3 py-1.5 text-foreground shadow-none">
          {skill.name}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export const FloatingSkillsKeyboard = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const parallaxRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [18, 10]), springConfig);
  const parallaxRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, -4]), springConfig);

  const fetchSecuritySkills = useCallback(async () => {
    const { data, error } = await supabase
      .from("skills")
      .select("id, name, icon, display_order")
      .eq("category", "security")
      .order("display_order");

    if (error) {
      console.error("Error fetching security skills:", error);
      setLoading(false);
      return;
    }

    if (data && data.length > 0) {
      setSkills(data);
    } else {
      setSkills([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchSecuritySkills();

    const channel = supabase
      .channel("skills-keyboard-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "skills" }, () => {
        fetchSecuritySkills();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchSecuritySkills]);

  useEffect(() => {
    if (!loading && skills.length > 0 && !hasAnimated) {
      const timer = setTimeout(() => setHasAnimated(true), reduceMotion ? 0 : 1000);
      return () => clearTimeout(timer);
    }
  }, [loading, skills, hasAnimated, reduceMotion]);

  useEffect(() => {
    if (!hasAnimated || reduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = e.clientX / window.innerWidth - 0.5;
      const normalizedY = e.clientY / window.innerHeight - 0.5;

      mouseX.set(normalizedX);
      mouseY.set(normalizedY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, hasAnimated, reduceMotion]);

  const handleKeycapClick = (skillId: string) => {
    const skillsSection = document.getElementById("skills-section");
    if (!skillsSection) return;

    skillsSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    window.dispatchEvent(new CustomEvent("portfolio:focus-skill", { detail: { skillId } }));
  };

  if (loading || skills.length === 0) return null;

  const keysPerRow = Math.min(skills.length, 8);
  const staticTilt = { rotateX: 12, rotateY: -8, rotateZ: 1 };

  return (
    <div ref={containerRef} className="relative mx-auto mb-12 w-full max-w-[28rem] pt-2 lg:mx-0 lg:mb-0" style={{ perspective: "1200px" }}>
      <motion.div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          rotateX: reduceMotion ? staticTilt.rotateX : parallaxRotateX,
          rotateY: reduceMotion ? staticTilt.rotateY : parallaxRotateY,
          rotateZ: 1,
        }}
        initial={reduceMotion ? false : { opacity: 0, x: 40, rotateY: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: reduceMotion ? 0 : 0.2,
        }}
      >
        <div className="relative" style={{ transformStyle: "preserve-3d" }}>
          <div
            className="absolute inset-0 rounded-lg"
            style={{
              transform: "translateZ(-8px)",
              background: "hsl(28 10% 7%)",
            }}
          />

          <div className="relative rounded-lg border border-border bg-card p-2.5 sm:p-3.5" style={{ transformStyle: "preserve-3d" }}>
            <div
              className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
              style={{
                transformStyle: "preserve-3d",
                maxWidth: `${keysPerRow * 52}px`,
              }}
            >
              {skills.map((skill, index) => (
                <Keycap
                  key={skill.id}
                  skill={skill}
                  index={index}
                  reduceMotion={Boolean(reduceMotion)}
                  onClick={() => handleKeycapClick(skill.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingSkillsKeyboard;
