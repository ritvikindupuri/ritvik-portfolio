import { SectionHeading } from "@/components/SectionHeading";
import { SiteIcon } from "@/components/SiteIcon";
import { supabase } from "@/integrations/supabase/client";
import { differenceInMonths, format, parseISO } from "date-fns";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  location?: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  description: string[];
  skills: string[];
  display_order?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

const Experience = () => {
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([]);
  const [, setTick] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetchExperiences();

    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const fetchExperiences = async () => {
    const { data, error } = await supabase.from("experience").select("*").order("display_order", { ascending: true });

    if (error) {
      console.error("Error fetching experiences:", error);
      return;
    }

    if (data) {
      setExperiences(data);
    }
  };

  const formatDateRange = useCallback((startDate: string, endDate: string | null, isCurrent: boolean) => {
    const start = parseISO(startDate);
    const startStr = format(start, "MMM yyyy");

    const calculateDuration = (fromDate: Date, toDate: Date) => {
      const totalMonths = differenceInMonths(toDate, fromDate);
      const adjustedMonths = totalMonths + 1;
      const years = Math.floor(adjustedMonths / 12);
      const remainingMonths = adjustedMonths % 12;

      let duration = "";
      if (years > 0) duration += `${years} yr${years > 1 ? "s" : ""} `;
      if (remainingMonths > 0 || years === 0) duration += `${remainingMonths} mo${remainingMonths !== 1 ? "s" : ""}`;

      return duration.trim();
    };

    if (isCurrent) {
      const duration = calculateDuration(start, new Date());
      return `${startStr} to Present, ${duration}`;
    }

    if (endDate) {
      const end = parseISO(endDate);
      const endStr = format(end, "MMM yyyy");
      const duration = calculateDuration(start, end);
      return `${startStr} to ${endStr}, ${duration}`;
    }

    return startStr;
  }, []);

  return (
    <section className="section-block">
      <div className="site-shell">
        <SectionHeading title="Experience" icon={Briefcase} />

        <div className="divide-y divide-border border-y border-border">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={reduceMotion ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.2), ease }}
              className="row-hover -mx-3 grid gap-4 px-3 py-8 lg:grid-cols-[200px_1fr] lg:gap-10"
            >
              <div className="text-sm text-muted-foreground">
                <p>{formatDateRange(exp.start_date, exp.end_date || null, exp.is_current)}</p>
                {exp.location ? (
                  <p className="mt-1 inline-flex items-center gap-1.5">
                    <SiteIcon icon={MapPin} className="h-3.5 w-3.5" />
                    {exp.location}
                  </p>
                ) : null}
              </div>
              <div>
                <h3 className="font-serif text-2xl text-foreground">{exp.title}</h3>
                <p className="mt-1 text-primary">{exp.company}</p>
                {exp.description && exp.description.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-primary" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {exp.skills && exp.skills.length > 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">{exp.skills.join(" · ")}</p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
