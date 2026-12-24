"use client";

import clsx from "clsx";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/ui/RevealText";
import {
  BRANCH_FILTER_TABS,
  BRANCH_TRACKS,
  FEE_TIERS,
} from "@/data/campus-data";
import type { BranchCategory } from "@/types/campus";

interface ProgramsSectionProps {
  onSelectTrack: (trackName: string) => void;
}

export function ProgramsSection({ onSelectTrack }: ProgramsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<BranchCategory>("all");

  const visibleBranches = useMemo(() => {
    if (activeCategory === "all") return BRANCH_TRACKS;
    return BRANCH_TRACKS.filter((b) => b.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="programs" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1312px]">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="crimson">02 / 6 ENGINEERING BRANCHES • 37+ PROGRAMS</Badge>
          <RevealText
            text="Structured Programs & Transparent Fee Plans"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[40px] sm:leading-[1.16]"
          />
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
            Clear batch durations, verified industrial project modules, and direct
            enrollment with zero hidden charges.
          </p>
        </div>

        {/* 3 Transparent Fee Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {FEE_TIERS.map((tier) => (
            <div
              key={tier.id}
              onClick={() => onSelectTrack(`${tier.title} (${tier.price})`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectTrack(`${tier.title} (${tier.price})`);
                }
              }}
              className={clsx(
                "card-elevation group cursor-pointer rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-red-600 sm:p-7",
                tier.popular
                  ? "border-2 border-red-600 bg-rose-50/75"
                  : "border border-slate-200 bg-slate-50 hover:bg-white"
              )}
            >
              <p
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-[0.08em]",
                  tier.accentTone === "emerald" ? "text-emerald-700" : "text-red-600"
                )}
              >
                {tier.eyebrow}
              </p>

              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                {tier.title}
              </h3>

              <p
                className={clsx(
                  "mt-2 font-[family-name:var(--font-sans)] text-[34px] font-bold leading-tight",
                  tier.accentTone === "emerald" ? "text-emerald-600" : "text-red-600"
                )}
              >
                {tier.price}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {tier.description}
              </p>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-slate-900 transition-colors group-hover:text-red-600">
                <span>Apply for {tier.title}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Branch Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
            Engineering &amp; Design Curricula
          </h3>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by branch">
            {BRANCH_FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={clsx(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200",
                    active
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curriculum Cards */}
        <div
          className={clsx(
            "mt-7 grid grid-cols-1 gap-6",
            visibleBranches.length === 1 ? "max-w-md" : "md:grid-cols-3"
          )}
        >
          {visibleBranches.map((branch) => (
            <article
              key={branch.id}
              className="card-elevation group flex flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={branch.image}
                  alt={branch.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-red-600">
                    {branch.badge}
                  </span>
                  <h4 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {branch.title}
                  </h4>

                  <ul className="mt-4 space-y-2.5">
                    {branch.modules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {branch.durationNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTrack(branch.title)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"
                  >
                    Enroll Batch <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
