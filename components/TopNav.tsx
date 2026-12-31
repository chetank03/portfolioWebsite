import React from "react";
import { SocialIcon } from "react-social-icons";
import { Social } from "../typings";
import { SECTIONS, useActiveSection } from "../utils/useActiveSection";

type Props = { socials: Social[] };

export default function TopNav({ socials }: Props) {
  const activeId = useActiveSection();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-muted/20 bg-page/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 md:px-16">
        <nav
          aria-label="Main menu"
          className="flex min-w-0 flex-1 gap-4 overflow-x-auto lg:gap-7"
        >
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`flex min-h-[56px] items-center whitespace-nowrap text-sm transition-colors hover:text-accent ${
                  isActive ? "text-accent" : "text-muted"
                }`}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          {socials.map((social) => (
            <SocialIcon
              key={social._id}
              url={social.url}
              label={social.title}
              fgColor="#B0A995"
              bgColor="transparent"
              className="!h-10 !w-10"
            />
          ))}
        </div>
      </div>
    </header>
  );
}
