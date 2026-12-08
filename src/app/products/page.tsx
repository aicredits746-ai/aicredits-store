import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { breadcrumbLd, faqLd, productListLd } from "@/lib/schema";
import { Faq } from "@/components/Faq";

const productFaqs = [
  { q: "Which credit pack should I choose?", a: "Estimate your monthly cloud or AI spend and how many months of runway you want, then pick the pack that covers it. Our credit calculator does the maths for you." },
  { q: "What do I get when I buy a credit pack?", a: "A ready-to-use account on the chosen platform with the full credit balance already applied, delivered on Telegram." },
  { q: "How do I pay?", a: "DM us on Telegram with your order. We confirm availability and today’s price, then share the payment details right in the chat." },
  { q: "Can I buy several packs at once?", a: "Yes. Choose a quantity on the product page or request a bulk quote for volume pricing and custom amounts." },
  { q: "What if a pack is sold out?", a: "Stock is updated live. Join restock alerts in the footer or message us — we can often source more quickly." },
];
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { QuoteSection } from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "All Credit Packs — AWS, Azure, GCP, OpenAI",
  description:
    "Every AWS, Azure, Google Cloud, OpenAI and MongoDB Atlas credit account we offer — $1K to $100K in credits. DM to buy, instant delivery.",
  alternates: { canonical: "/products" },
  openGraph: { images: ["/opengraph-image"], title: "All Cloud & AI Credit Packs", url: "/products" },
};

export default async function ProductsPage() {
  const catalog = await getCatalog();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "All credit packs", path: "/products" }]),
          productListLd(catalog.products, catalog.providers, "All cloud & AI credit packs"),
          faqLd(productFaqs),
        ]}
      />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/80" aria-current="page">All credit packs</span>
          </nav>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            All <span className="text-gradient">credit packs</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/60 sm:text-lg">
            AWS, Azure, Google Cloud, OpenAI and MongoDB Atlas credit accounts from $1K to $100K. Pick a pack and DM us for today’s price.
          </p>
          <div className="mt-10">
            <ProductsExplorer catalog={catalog} />
          </div>
        </div>
        <Faq faqs={productFaqs} title="Buying credit packs" />
        <QuoteSection platforms={catalog.providers.filter((p) => !p.comingSoon)} />
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
