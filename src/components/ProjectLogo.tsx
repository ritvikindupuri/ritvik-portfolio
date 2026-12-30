interface ProjectLogoProps {
  src: string;
  className?: string;
}

const ProjectLogo = ({ src, className = "" }: ProjectLogoProps) => {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-contain ${className}`}
    />
  );
};

export default ProjectLogo;
