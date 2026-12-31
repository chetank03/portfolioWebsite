import React from "react";

type Props = {
  label: string;
  action?: { href: string; text: string };
};

export default function SectionHeading({ label, action }: Props) {
  return (
    <div className="mb-12 flex w-full items-center gap-4">
      <h2 className="whitespace-nowrap font-serif text-xl text-muted md:text-2xl">
        <span aria-hidden="true" className="text-accent">
          /
        </span>{" "}
        {label}
      </h2>

      <span aria-hidden="true" className="h-px flex-1 bg-muted/40" />

      {action && (
        <a
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap font-sans text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          {action.text}
        </a>
      )}
    </div>
  );
}
