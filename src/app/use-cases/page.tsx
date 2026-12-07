import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCases } from "@/lib/content";
import { PageShell } from "@/components/PageShell";
import { CtaBand } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Best Cloud & AI Credits by Use Case",
  description: "Find the best cloud or AI credits for your workload — AI & ML, LLM apps, startups, web hosting, data analytics and Kubernetes.",
  alternates: { canonical: "/use-cases" },
  openGraph: { images: ["/opengraph-image"], title: "Best Cloud & AI Credits by Use Case", url: "/use-cases" },
};

export default function UseCasesIndex() {
  return (
    <PageShell
      crumbs={[{ name: "Use cases", path: "/use-cases" }]}
      title={<>Best credits <span className="text-gradient">for your workload</span></>}
      intro={<p>Pick what you’re building and we’ll show which platform’s credits fit best — and why.</p>}
      after={<CtaBand />}
    >
      <div className="mt-12 mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((u) => (
          <Link key={u.slug} href={`/use-cases/${u.slug}`} className="group glass flex flex-col rounded-3xl p-6 transition hover:border-white/20">
            <h2 className="font-display text-xl font-semibold text-white">{u.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{u.description}</p>
            <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-lime">
              See recommendations <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
