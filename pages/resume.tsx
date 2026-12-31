import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
// A picture of the PDF, because phones do not reliably show a PDF inside a page.
// Regenerate it with the command in the README whenever the PDF changes.
import preview from "../public/resume.webp";

const PDF = "/Chetan_Kodeboyina_Resume.pdf";

export default function Resume() {
  return (
    <main className="min-h-screen text-ink">
      <Head>
        <title>Resume | Chetan Kodeboyina</title>
        <meta name="description" content="Resume of Chetan Kodeboyina, new grad software and ML engineer." />
        <link rel="canonical" href="https://www.chetankodeboyina.com/resume" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      </Head>

      <header className="sticky top-0 z-10 border-b border-muted/40 bg-page">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
          <Link href="/" className="py-2 text-sm text-muted transition-colors hover:text-ink">
            Back to site
          </Link>
          <a
            href={PDF}
            download
            className="rounded-full border border-accentSoft bg-accentSoft px-6 py-2.5 text-sm font-semibold text-page transition-colors hover:border-accent hover:bg-accent"
          >
            Download
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-3 py-6 md:px-6 md:py-10">
        <h1 className="sr-only">Resume</h1>
        <a href={PDF} target="_blank" rel="noreferrer" className="block">
          <Image
            src={preview}
            alt="Resume of Chetan Kodeboyina. Opens the PDF, which has the full text."
            sizes="(min-width: 896px) 848px, 100vw"
            priority
            className="h-auto w-full rounded-sm"
          />
        </a>
        <p className="mt-4 text-center text-sm text-muted">Select the page to open the PDF.</p>
      </div>
    </main>
  );
}
