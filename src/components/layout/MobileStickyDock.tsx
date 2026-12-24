"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CAMPUS_INFO } from "@/data/campus-data";

interface MobileStickyDockProps {
  onOpenInquiry: () => void;
}

export function MobileStickyDock({ onOpenInquiry }: MobileStickyDockProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-lg lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <Button
          variant="frost"
          href={CAMPUS_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          WhatsApp
        </Button>
        <Button onClick={onOpenInquiry} className="flex-1">
          Book Free Demo
        </Button>
      </div>
    </div>
  );
}
