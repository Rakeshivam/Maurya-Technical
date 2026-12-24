"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { ALL_SEVEN_VERTICALS, DECK_DIVISIONS } from "@/data/campus-data";

export function DivisionsSection() {
  const [selectedVertical, setSelectedVertical] = useState(ALL_SEVEN_VERTICALS[2]);

  return (
    <section id="divisions" className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1340px]">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="indigo">01 / MULTI-DISCIPLINARY EXPERTISE</Badge>
          <RevealText
            text="Seven Specialized Divisions Under One Roof"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[40px] sm:leading-[1.16]"
          />
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
            Comprehensive engineering consulting and hands-on technical workshops built
            around real industry workflows.
          </p>
        </div>

        {/* Interactive Perspective Fanned Deck */}
        <div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5 lg:items-center lg:gap-5"
          style={{ perspective: "1350px" }}
        >
          {DECK_DIVISIONS.map((card, index) => {
            const isSelected = selectedVertical.deckId === card.id;
            const desktopAngle = [-12, -6, 0, 6, 12][index] ?? 0;

            return (
              <TiltCard
                key={card.id}
                maxTilt={7}
                baseRotateY={desktopAngle}
                onClick={() => {
                  const match = ALL_SEVEN_VERTICALS.find((v) => v.deckId === card.id);
                  if (match) setSelectedVertical(match);
                }}
                className={clsx(
                  "cursor-pointer transition-all duration-300",
                  index === 2 || isSelected ? "lg:z-20 lg:-translate-y-3" : "lg:z-10"
                )}
              >
                <article
                  className={clsx(
                    "group flex h-full flex-col overflow-hidden rounded-[22px] border bg-white transition-all duration-300",
                    isSelected
                      ? "border-2 border-red-600 crimson-glow"
                      : "border-slate-200 card-elevation hover:border-slate-300"
                  )}
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-wide text-slate-900 shadow-xs">
                      DIVISION {card.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-600">{card.stack}</p>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {card.summary}
                    </p>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        {/* All 7 Numbered Vertical Pills + Active Context Detail */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {ALL_SEVEN_VERTICALS.map((item) => {
            const active = selectedVertical.code === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setSelectedVertical(item)}
                className={clsx(
                  "cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-red-600",
                  active
                    ? "border-red-600 bg-red-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-100"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-5 flex max-w-2xl flex-col items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-center shadow-xs sm:flex-row sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">
            Selected: {selectedVertical.label}
          </span>
          <span className="text-xs font-medium text-slate-700 sm:text-sm">
            {selectedVertical.focus}
          </span>
        </div>
      </div>
    </section>
  );
}
