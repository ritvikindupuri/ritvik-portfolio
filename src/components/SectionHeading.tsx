import { SiteIcon } from "@/components/SiteIcon";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
}

export const SectionHeading = ({ title, description, icon }: SectionHeadingProps) => {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="flex items-center gap-3">
        {icon ? <SiteIcon icon={icon} brass className="h-5 w-5" /> : null}
        <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">{title}</h2>
      </div>
      {description ? <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
};
