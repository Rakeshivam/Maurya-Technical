import { MapPin, Star, Phone, MessageCircle, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CAMPUS_INFO } from "@/data/campus-data";

interface FooterProps {
  onOpenInquiry: () => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  return (
    <footer id="contact" className="bg-slate-50 px-4 pb-24 pt-4 sm:px-8 lg:px-16 lg:pb-16">
      <div className="mx-auto max-w-[1312px]">
        <div className="card-elevation grid grid-cols-1 items-center gap-7 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 lg:grid-cols-[290px_1fr_auto]">
          <div className="relative h-48 overflow-hidden rounded-2xl border border-slate-200 lg:h-44">
            <Image
              src="/images/campus-building.webp"
              alt="Maurya Technical Private Limited campus building at VIP Road, Alambagh, Lucknow"
              fill
              sizes="(max-width: 1024px) 100vw, 290px"
              className="object-cover"
            />
          </div>

          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              <span>
                {CAMPUS_INFO.rating} ★ Google Maps Verified • {CAMPUS_INFO.reviewCount} Reviews ({CAMPUS_INFO.fiveStarCount} × 5★)
              </span>
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-slate-900 sm:text-[22px]">
              {CAMPUS_INFO.legalName} ({CAMPUS_INFO.hindiName})
            </h3>

            <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{CAMPUS_INFO.address}</span>
            </p>

            <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
              {CAMPUS_INFO.hours} • Plus Code {CAMPUS_INFO.plusCode}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 border-t border-slate-100 pt-5 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-red-600">
              Direct Admissions & Campus Visit
            </span>

            <div className="space-y-1 text-sm font-bold text-slate-900">
              <a
                href={CAMPUS_INFO.phoneHref}
                className="flex items-center gap-2 hover:text-red-600"
              >
                <Phone className="h-4 w-4 text-slate-700" aria-hidden="true" />
                Call: {CAMPUS_INFO.phoneDisplay}
              </a>
              <a
                href={CAMPUS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-emerald-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                WhatsApp: {CAMPUS_INFO.whatsappDisplay}
              </a>
            </div>

            <div className="space-y-0.5 text-xs text-slate-600">
              <p>
                {CAMPUS_INFO.email} • mauryatechnical.in
              </p>
              <p>
                YouTube: {CAMPUS_INFO.youtubeHandle} • IG: {CAMPUS_INFO.instagramHandle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                href={CAMPUS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
              >
                Open Campus in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button variant="frost" size="md" onClick={onOpenInquiry}>
                Book Visit
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CAMPUS_INFO.legalName}. MCA &amp; MSME Registered Institute, Lucknow.
          </p>
          <p>Software Training • CAD/CAM • VLSI • Civil BIM • Placement Cell</p>
        </div>
      </div>
    </footer>
  );
}
