import { PROJECT_ICON_ART, ShieldFallbackIcon } from "@/components/projectIcons/art";
import type { IconMotion } from "@/components/projectIcons/motion";
import type { ProjectIconId } from "@/lib/projectIcon";

export const ProjectGlyph = ({
  name,
  play,
  hover,
  idle,
}: IconMotion & { name: ProjectIconId }) => {
  const Icon = PROJECT_ICON_ART[name] ?? ShieldFallbackIcon;
  return (
    <span data-icon={name} className="contents">
      <Icon play={play} hover={hover} idle={idle} />
    </span>
  );
};
