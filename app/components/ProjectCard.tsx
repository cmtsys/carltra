import Image from "next/image"
import type { Project } from "@/lib/projects";
import Link from "next/link";
import type { CSSProperties } from "react";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isVideo = project.image.endsWith(".mp4") || project.image.endsWith(".mov");


return (
    <Link
      className="card blur-in blur-in--soft"
      href={`/projects/${project.slug}`}
      style={{ "--blur-in-card-stagger": `${index * 70}ms` } as CSSProperties}
    >
      <div className="cardImage">
        {isVideo ? (
          <video
            src={project.image}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            unoptimized={project.image.toLowerCase().endsWith(".gif")}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        )}
      </div>

      <div>
        <span className="card-title">{project.title}</span>
        <span className="tagline">{project.tagline}</span>
      </div>
    </Link>
  )
}
