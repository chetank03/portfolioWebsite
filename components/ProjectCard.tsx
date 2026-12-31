import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Project } from "../typings";
import { projectPath } from "../utils/projectPath";

type Props = { project: Project };

const linkClasses =
  "font-sans text-sm uppercase tracking-widest text-muted transition-colors hover:text-accent";

export default function ProjectCard({ project }: Props) {
  return (
    <article className="flex flex-col rounded-3xl border border-accent/20 bg-card p-6 shadow-2xl shadow-black/30 md:p-8">
      {project.preview && (
        <Image
          src={project.preview.src}
          alt={project.preview.alt}
          width={960}
          height={600}
          // SVGs are already small and Next refuses to optimise them.
          unoptimized={project.preview.src.endsWith(".svg")}
          className="mb-6 w-full rounded-xl border border-accent/20"
        />
      )}
      <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">
        {project.title}
      </h3>

      <p className="mt-3 text-base text-ink">{project.summary}</p>
      <p className="mt-3 text-base leading-relaxed text-muted">
        {project.details}
      </p>
      <p className="mt-3 text-base font-semibold text-accent">
        {project.result}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology._id}
            className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent"
          >
            {technology.title}
          </span>
        ))}
      </div>

      {(project.story || project.linkToBuild || project.liveUrl) && (
        <div className="mt-auto flex flex-wrap gap-6 pt-6">
          {project.story && (
            <Link
              href={projectPath(project)}
              aria-label={`Read more about ${project.title}`}
              className="font-sans text-sm uppercase tracking-widest text-accent transition-colors hover:text-ink"
            >
              Read more →
            </Link>
          )}
          {project.linkToBuild && (
            <a
              href={project.linkToBuild}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className={linkClasses}
            >
              Source →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className={linkClasses}
            >
              Live →
            </a>
          )}
        </div>
      )}
    </article>
  );
}
