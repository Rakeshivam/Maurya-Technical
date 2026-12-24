"use client";

import clsx from "clsx";
import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/ui/RevealText";
import { CAMPUS_REELS, DEPLOYED_PROJECTS } from "@/data/campus-data";

interface CampusReelsSectionProps {
  onOpenTour: (reelId: string) => void;
}

export function CampusReelsSection({ onOpenTour }: CampusReelsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [scrubPct, setScrubPct] = useState(44);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setScrubPct((prev) => (prev >= 96 ? 18 : prev + 3));
    }, 350);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  return (
    <section id="campus-tour" className="bg-slate-100/90 px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1340px]">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="crimson">03 / LIFE AT ALAMBAGH HQ</Badge>
          <RevealText
            text="Inside Maurya Technical — Office, Labs & Events"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[40px] sm:leading-[1.16]"
          />
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
            Walk through our practical computer labs, executive briefing rooms, live
            mentoring sessions &amp; campus job fairs.
          </p>
        </div>

        {/* Interactive Coverflow Campus Video Reels */}
        <div
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5 lg:items-center lg:gap-4"
          style={{ perspective: "1350px" }}
        >
          {CAMPUS_REELS.map((reel, idx) => {
            const offset = idx - activeIndex;
            const isActive = offset === 0;
            const rotateY = Math.max(-16, Math.min(16, -offset * 8));

            return (
              <div
                key={reel.id}
                onClick={() => {
                  if (isActive) {
                    onOpenTour(reel.id);
                  } else {
                    setActiveIndex(idx);
                    setScrubPct(reel.progressPct);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) onOpenTour(reel.id);
                    else setActiveIndex(idx);
                  }
                }}
                style={
                  {
                    ["--reel-ry" as string]: `${rotateY}deg`,
                    ["--reel-scale" as string]: isActive ? "1.03" : "0.96",
                  } as React.CSSProperties
                }
                className={clsx(
                  "reel-coverflow-card group relative cursor-pointer overflow-hidden rounded-[22px] bg-slate-900 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-red-600",
                  isActive
                    ? "h-[360px] border-[2.5px] border-red-600 crimson-glow lg:z-20 lg:h-[388px]"
                    : "h-[300px] border border-slate-300 card-elevation lg:z-10 lg:h-[330px]"
                )}
              >
                <Image
                  src={reel.image}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                <span
                  className={clsx(
                    "absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110",
                    isActive ? "bg-red-600 text-white" : "bg-white/95 text-slate-900"
                  )}
                >
                  <Play
                    className={clsx("ml-0.5 h-5 w-5", isActive ? "fill-white" : "fill-slate-900")}
                    aria-hidden="true"
                  />
                </span>

                <div className="absolute inset-x-0 bottom-0 space-y-2 p-4">
                  <p
                    className={clsx(
                      "font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider",
                      isActive ? "text-red-200" : "text-slate-200"
                    )}
                  >
                    {isActive ? `● PLAYING • ${reel.elapsed}` : `VIDEO • ${reel.duration}`}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold leading-snug text-white">
                    {reel.title}
                  </h3>
                  {isActive && (
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/30">
                      <div
                        className="h-full rounded-full bg-red-600 transition-all duration-300"
                        style={{ width: `${scrubPct}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Deployed Enterprise & Trainee Projects */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPLOYED_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="card-elevation flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="60px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.07em] text-red-600">
                  {proj.category}
                </p>
                <p className="truncate font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
                  {proj.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
