"use client";

import clsx from "clsx";
import { useReveal } from "@/hooks/useReveal";

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
}

export function RevealText({
  text,
  as: Tag = "h2",
  className,
  immediate = false,
}: RevealTextProps) {
  const { ref, visible } = useReveal<HTMLHeadingElement>(0.15);
  const shown = immediate || visible;
  const lines = text.split("\n");
  let wordIndex = 0;

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block">
          {line.split(" ").map((word, idx) => {
            const delayMs = wordIndex * 55;
            wordIndex += 1;
            return (
              <span
                key={`${lineIdx}-${idx}`}
                style={{
                  transitionDelay: `${delayMs}ms`,
                }}
                className={clsx(
                  "inline-block transition-all duration-700 ease-out will-change-transform",
                  shown
                    ? "translate-y-0 opacity-100 blur-0"
                    : "translate-y-4 opacity-0 blur-[4px]"
                )}
              >
                {word}
                {idx < line.split(" ").length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
