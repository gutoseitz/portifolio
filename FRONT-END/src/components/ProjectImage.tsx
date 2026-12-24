import type { Project } from "../types";

type Props = { project: Project; className: string };

const ProjectImage = ({ project, className }: Props) => {
  const { src, width, height, fit } = project.image;

  return (
    <div
      className={`grid shrink-0 place-items-center overflow-hidden bg-[#161410] ${className}`}
    >
      <img
        src={src}
        width={width}
        height={height}
        loading="lazy"
        alt={
          fit === "logo" ? `Logo ${project.name}` : `Tela do ${project.name}`
        }
        className={fit === "logo" ? "" : "size-full object-cover object-top"}
      />
    </div>
  );
};

export default ProjectImage;
