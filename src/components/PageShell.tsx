import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbLd } from "@/lib/schema";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ContactFab } from "./ContactFab";
import { JsonLd } from "./JsonLd";

type Crumb = { name: string; path: string };

/** Standard inner page: navbar, breadcrumb (+ JSON-LD), H1, intro, content, footer. */
export function PageShell({
  crumbs,
  title,
  intro,
  jsonLd = [],
  children,
  after,
  fabMessage,
}: {
  crumbs: Crumb[]; // excluding Home
  title: React.ReactNode;
  intro?: React.ReactNode;
  jsonLd?: Record<string, unknown>[];
  children?: React.ReactNode;
  after?: React.ReactNode; // full-width sections after the main container
  fabMessage?: string; // pre-filled Telegram text for the floating Contact button
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={[breadcrumbLd(all), ...jsonLd]} />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" />
        <div className="relative mx-auto max-w-6xl px-5 pb-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            {all.map((c, i) =>
              i < all.length - 1 ? (
                <span key={c.path} className="flex items-center gap-1.5">
                  <Link href={c.path} className="hover:text-white">{c.name}</Link>
                  <ChevronRight className="size-3.5" />
                </span>
              ) : (
                <span key={c.path} className="text-white/80" aria-current="page">{c.name}</span>
              ),
            )}
          </nav>
          <h1 className="font-display mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl">{title}</h1>
          {intro && <div className="mt-4 max-w-2xl text-white/60 sm:text-lg">{intro}</div>}
          {children}
        </div>
        {after}
      </main>
      <Footer />
      <ContactFab message={fabMessage} />
    </>
  );
}
