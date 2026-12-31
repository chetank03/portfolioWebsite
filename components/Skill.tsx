import React from "react";
import { Skill as mySkill } from "../typings";

type Props = { skill: mySkill };

export default function Skill({ skill }: Props) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-accent/20 bg-card px-3 py-2">
      {skill.iconUrl && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink p-2">
          {/* Decorative: the name is written next to it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skill.iconUrl}
            alt=""
            className="h-full w-full object-contain"
          />
        </span>
      )}
      <span className="text-sm text-ink md:text-base">{skill.title}</span>
    </li>
  );
}
