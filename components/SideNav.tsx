import React from "react";
import { SECTIONS, useActiveSection } from "../utils/useActiveSection";

export default function SideNav() {
  const activeId = useActiveSection();

  return (
    <nav
      aria-label="Section dots"
      className="fixed left-2 top-1/2 z-40 hidden -translate-y-1/2 flex-col md:flex"
    >
      {SECTIONS.map((section) => {
        const isActive = activeId === section.id;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex min-h-[44px] min-w-[44px] items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                isActive ? "scale-150 bg-accent" : "bg-muted/80"
              }`}
            />
            <span
              className={`pointer-events-none absolute left-full whitespace-nowrap rounded-md bg-card px-2 py-1 font-sans text-xs uppercase tracking-widest opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                isActive ? "text-accent" : "text-muted"
              }`}
            >
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
