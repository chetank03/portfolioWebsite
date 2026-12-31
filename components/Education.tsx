import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { Education as EducationType } from "../typings";
import SectionHeading from "./SectionHeading";
import { formatMonthYear } from "../utils/formatDate";

type Props = { education: EducationType[] };

export default function Education({ education }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="mx-auto flex max-w-6xl flex-col px-6 py-24 md:px-16 md:py-32"
    >
      <SectionHeading label="education" />

      <div className="grid w-full gap-6 md:grid-cols-2">
        {education
          .slice()
          .sort(
            (a, b) =>
              new Date(b.dateStarted).getTime() -
              new Date(a.dateStarted).getTime()
          )
          .map((item) => (
            <article
              key={item._id}
              className="flex h-full flex-col items-center rounded-3xl border border-accent/20 bg-card p-6 text-center shadow-2xl shadow-black/30"
            >
              {item.logoUrl && (
                <div className="mb-5 flex h-24 w-40 items-center justify-center rounded-2xl border border-accent/20 bg-white px-4 shadow-lg shadow-accent/10">
                  <Image
                    src={item.logoUrl}
                    alt={`${item.school} logo`}
                    width={140}
                    height={72}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
              )}
              <p className="text-sm uppercase tracking-[6px] text-muted">
                {item.school}
              </p>
              <h3 className="mt-3 text-xl md:text-2xl font-serif font-semibold text-ink">
                {item.degree}
              </h3>
              <p className="mt-3 text-sm md:text-base text-muted">
                {item.location} | {formatMonthYear(item.dateStarted)} -{" "}
                {formatMonthYear(item.dateEnded)}
                {item.gpa ? ` | GPA ${item.gpa}` : ""}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {item.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </article>
          ))}
      </div>
    </motion.div>
  );
}
