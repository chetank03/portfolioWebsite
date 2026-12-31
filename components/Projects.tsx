import React from "react";
import { Project } from "../typings";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

type Props = { projects: Project[] };

const FEATURED_COUNT = 4;

export default function Projects({ projects }: Props) {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-24 md:px-16 md:py-32">
      <SectionHeading
        label="projects"
        action={{ href: "https://github.com/chetank03", text: "View GitHub →" }}
      />

      {/* The last featured project has no preview yet, so it keeps its natural height. */}
      <div className="grid gap-6 md:grid-cols-2 md:[&>*:last-child]:self-start">
        {featured.map((project) => (
          <ProjectCard key={project._id} project={project} />
        ))}
      </div>

      {rest.length > 0 && (
        <details className="mt-10">
          <summary className="mx-auto w-fit cursor-pointer rounded-full border border-accent/60 px-6 py-3 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/10">
            More projects ({rest.length})
          </summary>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
