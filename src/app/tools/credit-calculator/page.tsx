import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { PageShell } from "@/components/PageShell";
import { CreditCalculator } from "@/components/CreditCalculator";
import { QuoteSection } from "@/components/QuoteSection";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cloud Credit Calculator — How Long Will Your Credits Last?",
  description: "Free calculator for AWS, Azure, Google Cloud and OpenAI credits. Enter your monthly spend to see which credit pack you need, how long it lasts and how much you save.",
  alternates: { canonical: "/tools/credit-calculator" },
  openGraph: { title: "Cloud & AI Credit Calculator", url: "/tools/credit-calculator" },
};

export default async function CalculatorPage() {
  const catalog = await getCatalog();
  return (
    <PageShell
      crumbs={[{ name: "Credit calculator", path: "/tools/credit-calculator" }]}
      title={<>Credit <span className="text-gradient">calculator</span></>}
      intro={<p>Enter your expected monthly spend and how many months of runway you want — we’ll recommend the right credit pack and show your savings.</p>}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Cloud & AI Credit Calculator",
          url: abs("/tools/credit-calculator"),
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
