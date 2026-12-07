import { MapPin, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { ProviderIcon } from "./ProviderIcon";
import { Reveal, SectionHeading } from "./Reveal";

const accents = ["#c8ff4d", "#2ee6b8", "#3ec5ff"];
const platformLabel: Record<string, string> = { aws: "AWS credits", azure: "Azure credits", gcp: "Google Cloud credits", openai: "OpenAI credits", mongodb: "MongoDB credits" };

/** Customer reviews. Plain HTML (no Review/AggregateRating schema — self-serving reviews aren't eligible for rich results). */
export function Testimonials({ title, sub }: { title?: React.ReactNode; sub?: string }) {
  return (
    <section id="reviews" className="scroll-mt-24 relative overflow-x-clip py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
            eyebrow="Reviews"
            title={
              title ?? (
                <>
                  Trusted by <span className="text-gradient">startups across India</span>
                </>
              )
            }
          sub={sub ?? "What founders and engineering leaders say after switching to discounted cloud credits."}
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-3 lg:gap-5">
          {testimonials.map((t, i) => {
            const c = accents[i % accents.length];
            return (
              <li key={t.role + t.city} className={i === 1 ? "md:translate-y-6" : ""}>
                <Reveal delay={i * 0.1} className="h-full">
                  <figure
                    className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition duration-500 hover:-translate-y-1 sm:p-7"
                    style={{ ["--c" as string]: c }}
                  >
                    {/* accent glow + top line */}
                    <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40" style={{ background: c }} />
                    <div aria-hidden className="absolute inset-x-8 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c}99, transparent)` }} />

                    <div className="relative flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl border" style={{ borderColor: `${c}40`, background: `${c}14` }}>
                        <Quote className="size-5" style={{ color: c }} fill="currentColor" aria-hidden />
                      </span>
                      <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/70">
                        <ProviderIcon id={t.platform} className="size-3.5" />
                        {platformLabel[t.platform] ?? t.platform}
                      </span>
                    </div>

                    <blockquote className="relative mt-6 flex-1 text-[15px] leading-relaxed text-white/80 sm:text-base">
                      <p>“{t.quote}”</p>
                    </blockquote>

                    <figcaption className="relative mt-7 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                      <span
                        aria-hidden
                        className="font-display grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-ink"
                        style={{ background: `linear-gradient(135deg, ${c}, ${c}99)` }}
                      >
                        {t.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-white">
                          {t.role}
                          {t.company && <span className="font-normal text-white/60"> · {t.company}</span>}
                        </span>
                        <span className="mt-0.5 flex items-center gap-1 text-sm text-white/50">
                          <MapPin className="size-3.5" aria-hidden /> {t.city}, India
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
