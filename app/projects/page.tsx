import type { Metadata } from "next";
import { ProjectList } from "@/components/ProjectList";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Side projects by Rajib Mondal, including a resume builder and a developer community.",
};

export default function ProjectsPage() {
  return (
    <div className="wrap page">
      <h1>Projects</h1>
      <p className="lede">Things I built outside work, all with public code.</p>
      <ProjectList projects={projects} />
    </div>
  );
}
