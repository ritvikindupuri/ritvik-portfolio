import { projectVisual } from "@/lib/projectVisual";

export const ProjectMark = ({ title }: { title: string }) => {
  const visual = projectVisual(title);

  return (
    <div className="mt-1 flex h-14 w-14 shrink-0 items-center justify-center border border-border bg-card sm:h-16 sm:w-16">
      {visual.kind === "logo" ? (
        <img src={visual.src} alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
      ) : (
        <span className="font-serif text-lg text-primary sm:text-xl">{visual.initials}</span>
      )}
    </div>
  );
};
