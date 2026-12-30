import type { LucideIcon } from "lucide-react";

interface SiteIconProps {
  icon: LucideIcon;
  className?: string;
  brass?: boolean;
}

export const SiteIcon = ({ icon: Icon, className = "", brass = false }: SiteIconProps) => {
  return (
    <Icon
      aria-hidden
      strokeWidth={1.5}
      className={`h-4 w-4 shrink-0 ${brass ? "text-primary" : "text-muted-foreground"} ${className}`}
    />
  );
};
