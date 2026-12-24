"use client";

import { Play, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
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

const BACKDROP_SCENES = [
  "/images/computer-lab.webp",
  "/images/conference-room.webp",
  "/images/director-office.webp",
] as const;

const PLAYER_CLIPS = [
  {
    id: "mentoring",
    chapter: "Computer Labs & Seminar Hall Tour",
    tag: "Campus Tour",
    mainImage: "/images/team-meeting.webp",
    pipImage: "/images/director-office.webp",
    mainAlt: "Engineering trainers mentoring learners at Maurya Technical desk",
    pipAlt: "Executive office suite",
  },
  {
    id: "coding-lab",
    chapter: "Practical Coding & AI Engineering Labs",
    tag: "Live Labs",
    mainImage: "/images/computer-lab.webp",
    pipImage: "/images/conference-room.webp",
    mainAlt: "Learners working inside Maurya Technical computer lab",
    pipAlt: "Seminar briefing hall",
  },
  {
    id: "job-fair",
    chapter: "Placement Drives & Corporate Interviews",
    tag: "Placements",
    mainImage: "/images/job-fair.webp",
    pipImage: "/images/team-meeting.webp",
    mainAlt: "Campus placement recruitment drive at Maurya Technical",
    pipAlt: "Mentor evaluation table",
  },
] as const;

function formatElapsed(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function HeroSection({ onOpenTour }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxFrame = useRef<number | null>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [clipIndex, setClipIndex] = useState(0);
  const [playbackSeconds, setPlaybackSeconds] = useState(78);

  useEffect(() => {
    const backdropTimer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % BACKDROP_SCENES.length);
    }, 4500);

    const clipTimer = window.setInterval(() => {
      setClipIndex((prev) => (prev + 1) % PLAYER_CLIPS.length);
    }, 4200);

    const clockTimer = window.setInterval(() => {
      setPlaybackSeconds((prev) => (prev >= 158 ? 14 : prev + 1));
    }, 1000);

    return () => {
      window.clearInterval(backdropTimer);
      window.clearInterval(clipTimer);
      window.clearInterval(clockTimer);
      if (parallaxFrame.current !== null) {
        window.cancelAnimationFrame(parallaxFrame.current);
      }
    };
  }, []);

  const handleStageMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const stage = sectionRef.current;
    if (!stage) return;
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (parallaxFrame.current !== null) {
      window.cancelAnimationFrame(parallaxFrame.current);
    }

    parallaxFrame.current = window.requestAnimationFrame(() => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;

      stage.style.setProperty("--hero-px", nx.toFixed(3));
      stage.style.setProperty("--hero-py", ny.toFixed(3));
    });
  }, []);

  const handleStageLeave = useCallback(() => {
    const stage = sectionRef.current;
    if (!stage) return;

    if (parallaxFrame.current !== null) {
      window.cancelAnimationFrame(parallaxFrame.current);
      parallaxFrame.current = null;
    }

    stage.style.setProperty("--hero-px", "0");
    stage.style.setProperty("--hero-py", "0");
  }, []);

  const activeClip = PLAYER_CLIPS[clipIndex];
  const progressPercent = Math.min(94, Math.max(12, Math.round((playbackSeconds / 165) * 100)));

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      style={
        {
          ["--hero-px" as string]: "0",
          ["--hero-py" as string]: "0",
        } as React.CSSProperties
      }
      className="relative overflow-hidden bg-white pt-24 sm:pt-26 lg:pt-28"
    >
      {/* Real workstation & executive suite crossfade backdrop with mouse-depth shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -12px), calc(var(--hero-py, 0) * -8px), 0)",
        }}
      >
        <div className="animate-ken-burns relative h-full w-full">
          {BACKDROP_SCENES.map((src, idx) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover blur-[1px] transition-opacity duration-1000"
              style={{ opacity: sceneIndex === idx ? 0.94 : 0 }}
            />
          ))}
        </div>

        {/* Left-heavy daylight frost mask keeping copy high-contrast while preserving live lab movement on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(252,253,254,0.95) 0%, rgba(251,252,254,0.86) 36%, rgba(248,250,252,0.42) 58%, rgba(241,245,249,0.08) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(252,253,254,0.95) 0%, rgba(251,252,254,0.86) 44%, rgba(245,248,252,0.22) 72%, rgba(241,245,249,0.34) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1312px] px-4 pb-10 sm:px-6 lg:px-8 lg:pb-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[596px_1fr] lg:gap-8">
          <div className="space-y-5 sm:space-y-6">
            <div
              className="animate-hero-enter flex flex-wrap items-center gap-2.5"
              style={{ animationDelay: "40ms" }}
            >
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

            <p
              className="animate-hero-enter max-w-[560px] text-[15px] leading-relaxed text-slate-600 sm:text-[17px] sm:leading-[1.6]"
              style={{ animationDelay: "220ms" }}
            >
              Practical industrial training, corporate project internships, and dedicated
              placement drives across Software Development, Mechanical CAD, Electrical
              &amp; Civil Design at Maurya Technical.
            </p>

            <div
              className="animate-hero-enter flex flex-wrap items-center gap-3.5 pt-1"
              style={{ animationDelay: "300ms" }}
            >
              <Button href="#programs" size="lg">
                Explore Programs
              </Button>
              <Button variant="frost" size="lg" onClick={() => onOpenTour("coding-lab")}>
                <Play className="h-4 w-4 fill-slate-900 text-slate-900" aria-hidden="true" />
                Campus Video Tour
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3.5">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="animate-hero-enter card-elevation rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-3.5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:px-4"
                  style={{ animationDelay: `${360 + idx * 70}ms` }}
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

          {/* Right Perspective Showcase with multi-plane depth */}
          <div className="relative mx-auto w-full max-w-[650px] py-1 lg:py-3">
            {/* Floating Mentorship Card cleanly separated above player */}
            <div
              className="animate-hero-enter relative z-20 mb-3.5 ml-auto hidden w-[258px] sm:flex"
              style={{ animationDelay: "260ms" }}
            >
              <div
                className="w-full transition-transform duration-300 ease-out"
                style={{
                  transform:
                    "translate3d(calc(var(--hero-px, 0) * 18px), calc(var(--hero-py, 0) * 12px), 0)",
                }}
              >
                <div className="animate-float-slow pointer-events-auto w-full">
                  <TiltCard maxTilt={11} className="w-full rounded-2xl">
                    <button
                      type="button"
                      onClick={() => onOpenTour("mentoring")}
                      className="card-elevation flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 text-left backdrop-blur-md transition-colors hover:border-indigo-300"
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
              </div>
            </div>

            {/* Tilted Main Campus Video Player with ambient idle 3D sway + pointer parallax */}
            <div
              className="animate-hero-enter relative z-10 mx-auto max-w-[540px]"
              style={{ animationDelay: "160ms" }}
            >
              <div
                className="transition-transform duration-300 ease-out"
                style={{
                  transform:
                    "translate3d(calc(var(--hero-px, 0) * 10px), calc(var(--hero-py, 0) * 7px), 0)",
                }}
              >
                <div className="animate-hero-showcase">
                <TiltCard
                  maxTilt={10}
                  baseRotateY={-5}
                  baseRotateX={2}
                  scale={1.025}
                  className="rounded-[22px]"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onOpenTour(activeClip.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpenTour(activeClip.id);
                      }
                    }}
                    aria-label="Play Maurya Technical campus walkthrough video"
                    className="card-elevation group relative cursor-pointer overflow-hidden rounded-[22px] border border-slate-300/90 bg-white transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-red-600"
                  >
                    {/* Subtle diagonal sheen sweep */}
                    <div
                      aria-hidden="true"
                      className="animate-card-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />

                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
                      <span className="truncate text-xs font-semibold text-slate-900">
                        Maurya Technical Campus Walkthrough
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-800">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />
                        {activeClip.tag}
                      </span>
                    </div>

                    <div className="relative h-[220px] w-full overflow-hidden sm:h-[268px]">
                      {PLAYER_CLIPS.map((clip, idx) => (
                        <Image
                          key={clip.id}
                          src={clip.mainImage}
                          alt={clip.mainAlt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 768px) 92vw, 540px"
                          className="object-cover transition-all duration-1000 group-hover:scale-105"
                          style={{
                            opacity: clipIndex === idx ? 1 : 0,
                            transform: clipIndex === idx ? "scale(1.03)" : "scale(1)",
                          }}
                        />
                      ))}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/10 to-transparent" />

                      <div
                        className="absolute left-4 top-4 h-16 w-28 overflow-hidden rounded-xl border-2 border-white shadow-lg transition-transform duration-300 ease-out sm:h-[84px] sm:w-[138px]"
                        style={{
                          transform:
                            "translate3d(calc(var(--hero-px, 0) * -6px), calc(var(--hero-py, 0) * -4px), 24px)",
                        }}
                      >
                        <Image
                          src={activeClip.pipImage}
                          alt={activeClip.pipAlt}
                          fill
                          sizes="138px"
                          className="object-cover"
                        />
                      </div>

                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <span
                          aria-hidden="true"
                          className="animate-play-radar absolute inset-0 rounded-full bg-red-500"
                        />
                        <span className="crimson-glow relative flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 bg-white px-4 py-3">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-red-600 transition-all duration-700 ease-linear"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-semibold text-slate-900">
                          <Play className="h-3 w-3 shrink-0 fill-slate-900" aria-hidden="true" />
                          <span className="truncate">{activeClip.chapter}</span>
                        </span>
                        <span className="shrink-0 whitespace-nowrap font-[family-name:var(--font-mono)] tabular-nums text-slate-500">
                          {formatElapsed(playbackSeconds)} / 02:45
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
                </div>
              </div>
            </div>

            {/* Bottom Floating Widgets cleanly separated below scrub bar */}
            <div className="relative z-20 mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div
                className="animate-hero-enter sm:w-[268px]"
                style={{ animationDelay: "380ms" }}
              >
                <div
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      "translate3d(calc(var(--hero-px, 0) * -14px), calc(var(--hero-py, 0) * 11px), 0)",
                  }}
                >
                  <div className="animate-float-delayed">
                    <TiltCard maxTilt={10} className="rounded-2xl">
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
                </div>
              </div>

              <div
                className="animate-hero-enter sm:w-[262px]"
                style={{ animationDelay: "460ms" }}
              >
                <div
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transform:
                      "translate3d(calc(var(--hero-px, 0) * 16px), calc(var(--hero-py, 0) * -10px), 0)",
                  }}
                >
                  <div className="animate-float-slow">
                    <TiltCard maxTilt={10} className="rounded-2xl">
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
