import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { breadcrumbLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "Buy Cloud & AI Credits — AWS, Azure, Google Cloud, OpenAI",
  description: "Choose a platform and buy ready-to-use AWS, Azure, Google Cloud or OpenAI credit accounts. Pay with USDT, instant delivery, 7-day replacement.",
  alternates: { canonical: "/credits" },
  openGraph: { title: "Buy Cloud & AI Credits", url: "/credits" },
};

export default async function CreditsHub() {
  const catalog = await getCatalog();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Credits", path: "/credits" }])} />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/80" aria-current="page">Credits</span>
          </nav>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Buy <span className="text-gradient">cloud &amp; AI credits</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/60 sm:text-lg">
            Ready-to-use credit accounts for every major platform. Not sure which one?{" "}
            <Link href="/compare" className="text-lime underline underline-offset-2">Compare platforms</Link>.
          </p>
        </div>
        <Providers catalog={catalog} />
        <div className="flex justify-center pb-6">
          <Link href="/compare" className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 px-6 py-3.5 text-white/80 hover:border-lime/40 hover:text-white">
            Compare AWS vs Azure vs GCP vs OpenAI <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
        <HowItWorks />
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
