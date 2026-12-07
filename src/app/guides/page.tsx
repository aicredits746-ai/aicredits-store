import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { guides } from "@/lib/guides";
import { breadcrumbLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Cloud & AI Credits Guides",
  description: "Practical guides on buying and using AWS, Azure, Google Cloud and OpenAI credits, cutting cloud costs and paying with USDT.",
  alternates: { canonical: "/guides" },
  openGraph: { images: ["/opengraph-image"], title: "Cloud & AI Credits Guides", url: "/guides" },
};

export default function GuidesIndex() {
  const list = [...guides].sort((a, b) => b.updated.localeCompare(a.updated));
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }])} />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 pb-20 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/75" aria-current="page">Guides</span>
          </nav>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Cloud &amp; AI credits <span className="text-gradient">guides</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/55 sm:text-lg">
            How to get, choose and stretch AWS, Azure, Google Cloud, OpenAI and MongoDB credits — plus how to pay with USDT.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((g, i) => (
              <Reveal key={g.slug} delay={i * 0.05} className="h-full">
                <Link href={`/guides/${g.slug}`} className="group glass flex h-full flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:border-white/20">
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <Clock className="size-3.5" /> {g.readMins} min read
                  </div>
                  <h2 className="font-display mt-4 text-xl font-semibold text-white">{g.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">{g.description}</p>
                  <span className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-lime">
                    Read guide <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
