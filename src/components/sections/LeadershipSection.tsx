import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { CORE_TEAM, EXECUTIVE_LEADERS } from "@/data/campus-data";

export function LeadershipSection() {
  return (
    <section id="leadership" className="bg-slate-50 px-4 pt-16 pb-10 sm:px-6 sm:pt-20 lg:px-16 lg:pt-24">
      <div className="mx-auto max-w-[1312px] space-y-10">
        <div className="space-y-2.5">
          <Badge tone="gold">05 / EXECUTIVE LEADERSHIP &amp; FACULTY</Badge>
          <RevealText
            text="Guided by Academic & Industry Leaders"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[38px]"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {EXECUTIVE_LEADERS.map((leader) => (
            <TiltCard key={leader.id} maxTilt={5}>
              <article className="card-elevation flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-200 bg-white">
                <div className="relative h-[276px] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={leader.image}
                    alt={`${leader.name} — ${leader.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-red-600">
                    {leader.role}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-[21px] font-bold leading-snug text-slate-900">
                    {leader.name}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    {leader.credentials}
                  </p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>

        <div className="card-elevation rounded-2xl border border-slate-200 bg-white px-5 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-red-600">
            Core Training &amp; Operations Team ({CORE_TEAM.length})
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-slate-700">
            {CORE_TEAM.map((member) => (
              <span key={member.name} className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />
                <span className="font-semibold text-slate-900">{member.name}</span>
                <span className="text-slate-500">({member.role})</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
