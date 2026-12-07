import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { PageShell } from "@/components/PageShell";
import { CreditCalculator } from "@/components/CreditCalculator";
import { QuoteSection } from "@/components/QuoteSection";
import { abs, fitTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: fitTitle("Cloud Credit Calculator — How Long Will Your Credits Last?"),
  description: "Free calculator for AWS, Azure, Google Cloud, OpenAI and MongoDB Atlas credits. Enter your monthly spend to see which credit pack you need and how long it lasts.",
  alternates: { canonical: "/tools/credit-calculator" },
  openGraph: { images: ["/opengraph-image"], title: "Cloud & AI Credit Calculator", url: "/tools/credit-calculator" },
};

export default async function CalculatorPage() {
  const catalog = await getCatalog();
  return (
    <PageShell
      crumbs={[{ name: "Credit calculator", path: "/tools/credit-calculator" }]}
      title={<>Credit <span className="text-gradient">calculator</span></>}
      intro={<p>Enter your expected monthly spend and how many months of runway you want — we’ll recommend the right credit pack. Then DM us for the exact price.</p>}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Cloud & AI Credit Calculator",
          url: abs("/tools/credit-calculator"),
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
        },
      ]}
      after={<QuoteSection platforms={catalog.providers.filter((p) => !p.comingSoon)} />}
    >
      <div className="mt-10 mb-6">
        <CreditCalculator providers={catalog.providers} products={catalog.products} />
      </div>
    </PageShell>
  );
}
