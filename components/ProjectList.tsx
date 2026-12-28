import Image from "next/image";
import type { Project } from "@/content/projects";

export function ProjectList({
  projects,
  headingLevel: Heading = "h2",
}: {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="projects">
      {projects.map((project) => (
        <li key={project.title}>
          <Image
            src={project.image}
            alt={`${project.title} home screen`}
            sizes="(max-width: 760px) 92vw, 540px"
            placeholder="blur"
          />
          <Heading>{project.title}</Heading>
          <p>{project.description}</p>
          <p className="quiet">{project.stack}</p>
          <p className="link-row">
            {project.demo && (
              <a href={project.demo}>
                Open {project.title}
              </a>
            )}
            <a href={project.code}>
              Read the code<span className="sr-only"> for {project.title}</span>
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}
