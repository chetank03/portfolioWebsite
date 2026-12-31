import Link from "next/link";
import React from "react";
import { Cursor } from "react-simple-typewriter";
import { PageInfo, Social } from "../typings";
import BackgroundCircles from "./BackgroundCircles";
import { SocialIcon } from "react-social-icons";

type Props = { pageInfo: PageInfo; socials: Social[] };

export default function Hero({ pageInfo, socials }: Props) {
  return (
    <div className="relative h-screen flex flex-col space-y-8 items-center justify-center text-center overflow-hidden">
      <BackgroundCircles />

      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] md:h-[520px] md:w-[520px]"
      >
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="#EDE6D8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="500 34"
          transform="rotate(-100 100 100)"
        />
      </svg>

      <div className="absolute left-6 top-8 z-20 flex items-center justify-start gap-3 px-5 md:left-16 xl:left-24">
        {socials.map((social) => (
          <SocialIcon
            key={social._id}
            url={social.url}
            fgColor="#B0A995"
            bgColor="transparent"
            className="!h-10 !w-10"
          />
        ))}
      </div>

      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-accent/30 bg-card text-5xl font-serif font-semibold text-accent shadow-2xl shadow-accent/20">
        CK
      </div>

      <div className="z-20">
        <p className="text-sm uppercase text-muted pb-4 tracking-[10px] md:tracking-[15px]">
          {pageInfo?.role}
        </p>
        <h1 className="px-6 font-serif text-3xl font-semibold text-ink md:px-16 md:text-5xl lg:text-6xl">
          hi, <span className="text-accent">chetan</span> here.
          {/* Decorative, so kept out of the heading's accessible name. */}
          <span aria-hidden="true">
            <Cursor cursorColor="#9DBB93" />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl px-6 text-base text-ink md:text-xl">
          New grad software and ML engineer, NYU MS, May 2027. Open to full-time
          roles.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 px-6 pt-8 md:gap-4">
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

        <div className="flex flex-wrap items-center justify-center gap-3 px-6 pt-6 md:gap-4">
          <Link href="#about">
            <button className="heroButton">About</button>
          </Link>
          <Link href="#experience">
            <button className="heroButton">Experience</button>
          </Link>
          <Link href="#education">
            <button className="heroButton">Education</button>
          </Link>
          <Link href="#skills">
            <button className="heroButton">Skills</button>
          </Link>
          <Link href="#projects">
            <button className="heroButton">Projects</button>
          </Link>
          <Link href="#contact">
            <button className="heroButton">Contact</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
