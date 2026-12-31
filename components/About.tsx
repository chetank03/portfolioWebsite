import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { PageInfo } from "../typings";
import SectionHeading from "./SectionHeading";

type Props = { pageInfo: PageInfo };

export default function About({ pageInfo }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="mx-auto flex max-w-6xl flex-col px-6 py-24 md:px-16 md:py-32"
    >
      <SectionHeading label="about" />

      <div className="flex flex-col items-center gap-12 text-center md:flex-row md:text-left">
        <motion.div
          initial={{
            x: -200,
            opacity: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          whileInView={{
            x: 0,
            opacity: 1,
          }}
          viewport={{ once: true }}
          className="shrink-0"
        >
          <Image
            src="/chetan.jpg"
            alt="Chetan Kodeboyina"
            width={256}
            height={256}
            className="h-52 w-52 rounded-3xl border border-accent/30 object-cover shadow-2xl shadow-black/30 md:h-64 md:w-64"
          />
        </motion.div>
        <div className="space-y-5 md:space-y-6">
          <h3 className="text-xl md:text-4xl font-serif font-semibold">
            Backend services, performance and{" "}
            <span className="underline decoration-accent/50">machine learning</span>
          </h3>
          <p className="text-sm md:text-lg lg:text-lg">
            {pageInfo?.backgroundInformation}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
