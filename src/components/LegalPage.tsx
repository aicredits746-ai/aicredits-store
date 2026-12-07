import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ContactFab } from "./ContactFab";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/schema";

export type LegalSection = { h: string; p: string[] };

export function LegalPage({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: title, path }])} />
      <Navbar />
      <main className="flex-1 pt-28 pb-20 sm:pt-36">
        <article className="mx-auto max-w-3xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/75" aria-current="page">{title}</span>
          </nav>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-white/60">
            Last updated <time dateTime={updated}>{new Date(updated).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
          </p>
          <p className="mt-8 leading-relaxed text-white/70">{intro}</p>
          {sections.map((s, i) => (
            <section key={s.h} className="mt-10">
              <h2 className="font-display text-xl font-bold text-white">
                {i + 1}. {s.h}
              </h2>
              {s.p.map((t) => (
                <p key={t.slice(0, 40)} className="mt-3 leading-relaxed text-white/60">{t}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
