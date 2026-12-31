import React from "react";
import Lattice from "./Lattice";

export default function Hero() {
  return (
    <div className="mx-auto grid min-h-screen max-w-6xl content-center items-center gap-10 px-6 pb-16 pt-28 md:grid-cols-2 md:gap-14 md:px-16">
      <div className="md:order-2">
        <h1 className="font-serif text-5xl font-semibold leading-tight text-ink lg:text-6xl">
          Chetan <span className="text-accent">Kodeboyina</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
          New grad software and ML engineer in New York, finishing an MS at NYU
          in May 2027. I build backend services and machine learning systems,
          and track down why slow things are slow. Open to full-time roles.
        </p>

        <div className="mt-10 flex flex-wrap gap-3 md:gap-4">
          <a
            href="/Chetan_Kodeboyina_Resume.pdf"
            download
            className="rounded-full border border-accentSoft bg-accentSoft px-6 py-3 text-sm font-semibold text-page transition-colors hover:border-accent hover:bg-accent"
          >
            Download resume
          </a>
          <a
            href="#projects"
            className="rounded-full border border-accent/60 px-6 py-3 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/10"
          >
            View projects
          </a>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-xs md:order-1 md:max-w-none">
        <Lattice />
        <figcaption className="mt-4 text-center text-xs text-muted">
          A binomial lattice, as in my option pricing engine. Move over it to
          tilt the odds.
        </figcaption>
      </figure>
    </div>
  );
}
