"use client";

import { Play, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { CAMPUS_INFO, HERO_STATS, TICKER_ITEMS } from "@/data/campus-data";

interface HeroSectionProps {
  onOpenTour: (initialReelId?: string) => void;
}

const STAT_ACCENT: Record<string, string> = {
  gold: "text-amber-600",
  indigo: "text-indigo-600",
  emerald: "text-emerald-600",
};

export function HeroSection({ onOpenTour }: HeroSectionProps) {
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSceneIndex((prev) => (prev === 0 ? 1 : 0));
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white pt-24 sm:pt-26 lg:pt-28">
      {/* Real workstation & executive suite crossfade backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ken-burns relative h-full w-full">
          <Image
            src="/images/director-office.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover blur-[1.5px] transition-opacity duration-1000"
            style={{ opacity: sceneIndex === 1 ? 0.92 : 0 }}
          />
          <Image
            src="/images/computer-lab.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover blur-[1.5px] transition-opacity duration-1000"
            style={{ opacity: sceneIndex === 0 ? 0.92 : 0 }}
          />
        </div>

        {/* Left-heavy daylight frost mask keeping copy high-contrast while preserving right classroom clarity */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(252,253,254,0.96) 0%, rgba(251,252,254,0.89) 38%, rgba(248,250,252,0.52) 60%, rgba(241,245,249,0.16) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-36"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(252,253,254,0.96) 0%, rgba(251,252,254,0.88) 46%, rgba(245,248,252,0.22) 72%, rgba(241,245,249,0.34) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1312px] px-4 pb-10 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[596px_1fr] lg:gap-8">
          <div className="space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="crimson" pulse>
                MCA &amp; MSME REGISTERED • LUCKNOW
              </Badge>
              <Badge tone="indigo">ADMISSIONS OPEN 2026</Badge>
            </div>

            <RevealText
              as="h1"
              immediate
              text={"Build Real Skills.\nLaunch Your Career."}
              className="font-[family-name:var(--font-display)] text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[58px] lg:leading-[1.08]"
            />

            <p className="max-w-[560px] text-[15px] leading-relaxed text-slate-600 sm:text-[17px] sm:leading-[1.6]">
              Practical industrial training, corporate project internships, and dedicated
              placement drives across Software Development, Mechanical CAD, Electrical
              &amp; Civil Design at Maurya Technical.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button href="#programs" size="lg">
                Explore Programs
              </Button>
              <Button variant="frost" size="lg" onClick={() => onOpenTour("coding-lab")}>
                <Play className="h-4 w-4 fill-slate-900 text-slate-900" aria-hidden="true" />
                Campus Video Tour
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3.5">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="card-elevation rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-3.5 backdrop-blur-sm sm:px-4"
                >
                  <p className={`whitespace-nowrap text-[13px] font-bold sm:text-[17px] ${STAT_ACCENT[stat.tone]}`}>
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Perspective Showcase */}
          <div className="relative mx-auto w-full max-w-[650px] py-1 lg:py-3">
            {/* Floating Mentorship Card cleanly separated above player */}
            <div className="animate-float-slow pointer-events-auto relative z-20 mb-3.5 ml-auto hidden w-[258px] sm:flex">
              <TiltCard maxTilt={9} className="w-full">
                <button
                  type="button"
                  onClick={() => onOpenTour("mentoring")}
                  className="card-elevation flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 text-left backdrop-blur-md transition-colors hover:border-indigo-300"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200">
                    <Image
                      src="/images/team-meeting.webp"
                      alt="Mentoring session at Maurya Technical"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      Practical Mentorship
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
                      Live Project Sprints
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      Software · CAD · VLSI
                    </p>
                  </div>
                </button>
              </TiltCard>
            </div>

            {/* Tilted Main Campus Video Player */}
            <TiltCard
              maxTilt={6}
              baseRotateY={-6}
              baseRotateX={2}
              className="relative z-10 mx-auto max-w-[540px]"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onOpenTour("mentoring")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenTour("mentoring");
                  }
                }}
                aria-label="Play Maurya Technical campus walkthrough video"
                className="card-elevation group cursor-pointer overflow-hidden rounded-[22px] border border-slate-300/90 bg-white transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-red-600"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
                  <span className="truncate text-xs font-semibold text-slate-900">
                    Maurya Technical Campus Walkthrough
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-800">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />
                    Campus Tour
                  </span>
                </div>

                <div className="relative h-[220px] w-full overflow-hidden sm:h-[268px]">
                  <Image
                    src="/images/team-meeting.webp"
                    alt="Engineering trainers mentoring learners at Maurya Technical desk"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 540px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />

                  <div className="absolute left-4 top-4 h-16 w-28 overflow-hidden rounded-xl border-2 border-white shadow-lg sm:h-[84px] sm:w-[138px]">
                    <Image
                      src="/images/director-office.webp"
                      alt="Executive office suite"
                      fill
                      sizes="138px"
                      className="object-cover"
                    />
                  </div>

                  <span className="crimson-glow absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-white transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true" />
                  </span>
                </div>

                <div className="space-y-2 bg-white px-4 py-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-3/5 rounded-full bg-red-600 transition-all duration-500 group-hover:w-3/4" />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                      <Play className="h-3 w-3 fill-slate-900" aria-hidden="true" />
                      Computer Labs &amp; Seminar Hall Tour
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-slate-500">
                      01:18 / 02:45
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Bottom Floating Widgets cleanly separated below scrub bar */}
            <div className="relative z-20 mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="animate-float-delayed sm:w-[268px]">
                <TiltCard maxTilt={8}>
                  <a
                    href="#placements"
                    className="card-elevation flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white/95 p-3 backdrop-blur-md transition-colors hover:border-emerald-300"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-emerald-200">
                      <Image
                        src="/images/placed-annu.webp"
                        alt="Annu Singh placed at NIVRAJ Software Solutions"
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        Verified Placement
                      </p>
                      <p className="truncate font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
                        Annu Singh • Developer
                      </p>
                      <p className="truncate text-[11px] font-medium text-slate-600">
                        NIVRAJ Software Solutions
                      </p>
                    </div>
                  </a>
                </TiltCard>
              </div>

              <div className="animate-float-slow sm:w-[262px]">
                <TiltCard maxTilt={8}>
                  <a
                    href="#contact"
                    className="card-elevation block rounded-2xl border border-amber-200 bg-white/95 px-4 py-3 backdrop-blur-md transition-colors hover:border-amber-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        4.8★ ({CAMPUS_INFO.reviewCount} Google Reviews)
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-[15px] font-bold text-slate-900">
                      VIP Rd, Alambagh, Lucknow
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Beside Gurudwara Bhai Lalo Ji • Till 9 PM
                    </p>
                  </a>
                </TiltCard>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Highlight Marquee */}
      <div className="relative overflow-hidden bg-red-700 py-3 text-white">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-bold uppercase tracking-[0.09em]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-red-200">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
