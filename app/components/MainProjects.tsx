import projects from "@/lib/projects";
import RevealGrid from "./RevealGrid";
import ProjectCard from "./ProjectCard";

export default function MainProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <RevealGrid>
      {featured.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} />
      ))}
    </RevealGrid>
  );
}