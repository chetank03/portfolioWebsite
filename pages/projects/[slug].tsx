import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../../data/portfolioData";
import { Project } from "../../typings";
import { projectPath, projectSlug } from "../../utils/projectPath";

type Props = { project: Project };

const linkClasses =
  "rounded-full border border-accent/60 px-6 py-3 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/10";

export default function ProjectPage({ project }: Props) {
  const title = `${project.title} | Chetan Kodeboyina`;

  return (
    <div className="min-h-screen text-ink">
      <Head>
        <title>{title}</title>
        <meta name="description" content={project.summary} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={project.summary} />
        <link
          rel="canonical"
          href={`https://www.chetankodeboyina.com${projectPath(project)}`}
        />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      </Head>

      <header className="border-b border-muted/40 bg-page">
        <div className="mx-auto max-w-3xl px-6 py-3">
          <Link
            href="/#projects"
            className="inline-block py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Back to projects
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <h1 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          {project.summary}
        </p>
        <p className="mt-4 text-base font-semibold text-accent md:text-lg">
          {project.result}
        </p>

        {project.preview && (
          <Image
            src={project.preview.src}
            alt={project.preview.alt}
            width={960}
            height={600}
            priority
            unoptimized={project.preview.src.endsWith(".svg")}
            className="mt-8 w-full rounded-xl border border-accent/20"
          />
        )}

        {project.story?.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-serif text-xl font-semibold md:text-2xl">
              {section.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed md:text-lg md:leading-relaxed">
              {section.text}
            </p>
          </section>
        ))}

        <p className="mt-10 text-sm text-muted">
          Built with {project.technologies.map((t) => t.title).join(", ")}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.linkToBuild && (
            <a href={project.linkToBuild} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              Source code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              Live site
            </a>
          )}
        </div>
      </main>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.filter((p) => p.story).map(projectPath),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => ({
  props: { project: projects.find((p) => projectSlug(p) === params?.slug)! },
});
