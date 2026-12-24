import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { CAMPUS_EVENTS, PLACED_ALUMNI } from "@/data/campus-data";

export function PlacementsSection() {
  return (
    <section id="placements" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1312px] grid-cols-1 items-center gap-10 lg:grid-cols-[436px_1fr] lg:gap-11">
        <div className="space-y-4">
          <Badge tone="emerald">04 / VERIFIED PLACEMENTS</Badge>
          <RevealText
            text={"Real Trainees.\nReal Corporate Offers."}
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl"
          />
          <p className="text-[15px] font-medium leading-relaxed text-slate-700">
            &ldquo;Direct project exposure and structured mock interviews transform fresh
            graduates into confident software and design engineers.&rdquo;
          </p>

          <div className="grid grid-cols-3 gap-2.5 pt-2">
            {CAMPUS_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="relative h-[86px] overflow-hidden rounded-xl border border-slate-200"
              >
                <Image
                  src={ev.image}
                  alt={ev.alt}
                  fill
                  sizes="140px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PLACED_ALUMNI.map((alumnus) => (
            <TiltCard key={alumnus.id} maxTilt={6}>
              <article className="card-elevation overflow-hidden rounded-[20px] border border-slate-200 bg-white transition-all duration-300 hover:border-emerald-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={alumnus.image}
                    alt={`${alumnus.name} placed at ${alumnus.company}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 270px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="space-y-1 p-4 sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-emerald-600">
                    Verified Placement
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {alumnus.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-indigo-600">
                    {alumnus.role}
                  </p>
                  <p className="text-xs font-medium text-slate-600">{alumnus.company}</p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
