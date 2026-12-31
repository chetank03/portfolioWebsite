import Head from "next/head";
import Education from "../components/Education";
import Hero from "../components/Hero";
import { Education as EducationType, Experience, Highlight, PageInfo, Skill, Project, Social } from "../typings";
import About from "../components/About";
import WorkExperience from "../components/WorkExperience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import ContactMe from "../components/ContactMe";
import SideNav from "../components/SideNav";
import Link from "next/link";
import { ArrowUpIcon } from "@heroicons/react/24/solid";
import {
  experiences,
  education,
  highlights,
  pageInfo,
  projects,
  skills,
  socials,
} from "../data/portfolioData";

const SITE_URL = "https://www.chetankodeboyina.com";
const TITLE = "Chetan Kodeboyina | Portfolio";
const DESCRIPTION =
  "New grad software and ML engineer, NYU MS, May 2027. Backend services, performance work and machine learning, with measured results.";

type Props = {
  highlights: Highlight[];
  pageInfo: PageInfo;
  experiences: Experience[];
  education: EducationType[];
  skills: Skill[];
  projects: Project[];
  socials: Social[];
};

const Home = ({ highlights, pageInfo, experiences, education, projects, skills, socials }: Props) => {
  return (
    <div className="bg-page bg-[radial-gradient(circle_at_top,#2B3028_0%,#1E211C_42%,#171A15_100%)] text-ink overflow-x-hidden z-0">
      <Head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-accent/40 focus:bg-card focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <SideNav />

      {/* Hero */}
      <section id="hero" tabIndex={-1} className="outline-none">
        <Hero pageInfo={pageInfo} socials={socials} highlights={highlights} />
      </section>

      <main>
        {/* About */}
        <section id="about" className="border-t border-muted/40">
          <About pageInfo={pageInfo} />
        </section>

        {/* Experiences */}
        <section id="experience" className="border-t border-muted/40">
          <WorkExperience experiences={experiences} />
        </section>

        {/* Education */}
        <section id="education" className="border-t border-muted/40">
          <Education education={education} />
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-muted/40">
          <Skills skills={skills} />
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-muted/40">
          <Projects projects={projects} />
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-muted/40">
          <ContactMe pageInfo={pageInfo} />
        </section>
      </main>

      <Link href="#hero" aria-label="Back to top">
        <footer className="sticky bottom-5 z-30 flex w-full cursor-pointer justify-end pr-5 md:pr-10">
          <div className="flex items-center justify-center">
            <div className="h-10 w-10 bg-accent/80 rounded-full flex items-center justify-center shadow-lg shadow-accent/20">
              <ArrowUpIcon className="h-6 w-6 text-page animate-pulse" />
            </div>
          </div>
        </footer>
      </Link>
    </div>
  );
};

export default Home;

export async function getStaticProps() {
  return {
    props: {
      highlights,
      pageInfo,
      experiences,
      education,
      skills,
      projects,
      socials,
    },
  };
}
