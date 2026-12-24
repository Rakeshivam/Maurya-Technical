"use client";

import clsx from "clsx";
import { Pause, Play, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CAMPUS_REELS, NAV_LINKS } from "@/data/campus-data";

interface CampusTourModalProps {
  open: boolean;
  initialReelId?: string;
  onClose: () => void;
  onOpenInquiry: () => void;
}

export function CampusTourModal({
  open,
  initialReelId,
  onClose,
  onOpenInquiry,
}: CampusTourModalProps) {
  const [selectedId, setSelectedId] = useState(initialReelId || CAMPUS_REELS[1].id);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(32);

  useEffect(() => {
    if (initialReelId) {
      setSelectedId(initialReelId);
      setProgress(24);
      setPlaying(true);
    }
  }, [initialReelId]);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          const currentIdx = CAMPUS_REELS.findIndex((r) => r.id === selectedId);
          const next = CAMPUS_REELS[(currentIdx + 1) % CAMPUS_REELS.length];
          setSelectedId(next.id);
          return 12;
        }
        return prev + 2;
      });
    }, 280);
    return () => window.clearInterval(id);
  }, [open, playing, selectedId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeReel = CAMPUS_REELS.find((r) => r.id === selectedId) ?? CAMPUS_REELS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Maurya Technical Campus Menu and Walkthrough Tour"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-3xl border border-slate-200 bg-slate-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
          <span className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-wide text-slate-900">
            MAURYA CAMPUS TOUR &amp; MENU
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-200"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="space-y-5 p-4 sm:p-5">
          {/* Interactive Tour Video Card */}
          <div className="card-elevation overflow-hidden rounded-2xl border-2 border-red-600 bg-white">
            <div className="relative h-56 w-full overflow-hidden sm:h-64">
              <Image
                src={activeReel.image}
                alt={activeReel.title}
                fill
                sizes="560px"
                className={clsx(
                  "object-cover transition-transform duration-1000",
                  playing && "scale-105"
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
                className="crimson-glow absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white transition-transform hover:scale-110"
              >
                {playing ? (
                  <Pause className="h-6 w-6 fill-white" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 fill-white" />
                )}
              </button>
            </div>

            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">
                  ● {activeReel.title}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-slate-500">
                  {activeReel.elapsed}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-red-600 transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                {activeReel.caption}
              </p>
            </div>
          </div>

          {/* Room Switcher Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {CAMPUS_REELS.map((reel) => {
              const selected = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(reel.id);
                    setProgress(20);
                    setPlaying(true);
                  }}
                  className="cursor-pointer space-y-1 text-left"
                >
                  <div
                    className={clsx(
                      "relative h-14 w-full overflow-hidden rounded-xl border transition-all",
                      selected
                        ? "border-2 border-red-600 shadow-sm"
                        : "border-slate-200 opacity-80 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={reel.image}
                      alt={reel.title}
                      fill
                      sizes="110px"
                      className="object-cover"
                    />
                  </div>
                  <p
                    className={clsx(
                      "truncate text-[11px] font-semibold",
                      selected ? "text-slate-900" : "text-slate-500"
                    )}
                  >
                    {reel.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quick Section Navigation */}
          <div className="space-y-2">
            {NAV_LINKS.slice(0, 4).map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-xs transition-colors hover:border-red-300 hover:bg-rose-50/40"
              >
                <span>
                  0{idx + 1} / {link.label}
                </span>
                <ArrowRight className="h-4 w-4 text-red-600" />
              </a>
            ))}
          </div>

          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
          >
            Book Campus Demo Session
          </Button>
        </div>
      </div>
    </div>
  );
}
