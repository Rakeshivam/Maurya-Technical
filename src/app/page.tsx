"use client";

import { useState } from "react";
import { MobileStickyDock } from "@/components/layout/MobileStickyDock";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CampusTourModal } from "@/components/modals/CampusTourModal";
import { InquiryModal } from "@/components/modals/InquiryModal";
import { CampusReelsSection } from "@/components/sections/CampusReelsSection";
import { DivisionsSection } from "@/components/sections/DivisionsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { PlacementsSection } from "@/components/sections/PlacementsSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";

export default function HomePage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [activeReelId, setActiveReelId] = useState<string | undefined>("coding-lab");
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined);

  const openTourModal = (reelId?: string) => {
    setActiveReelId(reelId || "coding-lab");
    setTourOpen(true);
  };

  const openInquiryModal = (track?: string) => {
    setSelectedTrack(track);
    setInquiryOpen(true);
  };

  return (
    <>
      <Navbar
        onOpenInquiry={() => openInquiryModal()}
        onOpenTour={() => openTourModal("conference")}
      />

      <main>
        <HeroSection onOpenTour={openTourModal} />
        <DivisionsSection />
        <ProgramsSection onSelectTrack={openInquiryModal} />
        <CampusReelsSection onOpenTour={openTourModal} />
        <PlacementsSection />
        <LeadershipSection />
      </main>

      <Footer onOpenInquiry={() => openInquiryModal()} />
      <MobileStickyDock onOpenInquiry={() => openInquiryModal()} />

      <CampusTourModal
        open={tourOpen}
        initialReelId={activeReelId}
        onClose={() => setTourOpen(false)}
        onOpenInquiry={() => openInquiryModal()}
      />

      <InquiryModal
        open={inquiryOpen}
        defaultTrack={selectedTrack}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
}
