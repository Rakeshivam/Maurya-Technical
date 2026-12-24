"use client";

import clsx from "clsx";
import { Menu, Phone } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { CAMPUS_INFO, NAV_LINKS } from "@/data/campus-data";

interface NavbarProps {
  onOpenInquiry: (defaultTrack?: string) => void;
  onOpenTour: () => void;
}

export function Navbar({ onOpenInquiry, onOpenTour }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-5 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className={clsx(
          "mx-auto flex max-w-[1312px] items-center justify-between rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5",
          scrolled
            ? "border-slate-200/95 bg-white/95 shadow-lg shadow-slate-900/6"
            : "border-slate-200/80 bg-white/90 card-elevation"
        )}
      >
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-red-600 sm:gap-2.5"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs sm:h-10 sm:w-10">
            <Image
              src="/images/logo.webp"
              alt="Maurya Technical Private Limited logo"
              fill
              priority
              sizes="40px"
              className="object-contain p-1"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-[family-name:var(--font-display)] text-[13px] font-extrabold tracking-[0.03em] text-slate-900 sm:text-[15px]">
              <span className="sm:hidden">MAURYA TECH</span>
              <span className="hidden sm:inline">{CAMPUS_INFO.shortBrand}</span>
            </span>
            <span className="mt-1 hidden text-[9px] font-bold tracking-[0.11em] text-red-600 sm:block">
              {CAMPUS_INFO.tagline}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={clsx(
                  "inline-flex items-center gap-1.5 text-[13px] transition-colors hover:text-red-600",
                  index === 0
                    ? "font-bold text-slate-900"
                    : "font-medium text-slate-600"
                )}
              >
                {index === 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-red-600"
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={CAMPUS_INFO.phoneHref}
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-100 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
            <span>{CAMPUS_INFO.phoneDisplay}</span>
          </a>

          <Button
            size="md"
            onClick={() => onOpenInquiry()}
            className="px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Apply Now
          </Button>

          <button
            type="button"
            onClick={onOpenTour}
            aria-label="Open campus menu and video tour"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-900 transition-colors hover:bg-slate-200 lg:hidden"
          >
            <Menu className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
