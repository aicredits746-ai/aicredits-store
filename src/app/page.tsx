import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Providers } from "@/components/Providers";
import { Products } from "@/components/Products";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Faq } from "@/components/Faq";
import { CtaBand, Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { getCatalog } from "@/lib/catalog";
import { faqs } from "@/lib/data";
import { faqLd, organizationLd, productListLd, websiteLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { NetworkSection } from "@/components/NetworkSection";
import { Testimonials } from "@/components/Testimonials";

export default async function Home() {
  const catalog = await getCatalog();
  return (
    <>
      <JsonLd
        data={[
          organizationLd(),
          websiteLd(),
          productListLd(catalog.products, catalog.providers, "Cloud & AI credit accounts"),
          faqLd(faqs),
        ]}
      />
      <Navbar />
      <main className="flex-1">
        <Hero catalog={catalog} />
        <Marquee />
        {/* Below-the-fold sections skip layout/paint until scrolled near (faster first paint; content stays in the HTML). */}
        <div className="cv-auto">
          <Providers catalog={catalog} />
        </div>
        <div className="cv-auto">
          <Products catalog={catalog} />
        </div>
        <div className="cv-auto">
          <HowItWorks />
        </div>
        <div className="cv-auto">
          <Features />
        </div>
        <div className="cv-auto">
          <Testimonials />
        </div>
        <div className="cv-auto">
          <QuoteSection platforms={catalog.providers.filter((p) => !p.comingSoon)} />
        </div>
        <div className="cv-auto">
          <NetworkSection providers={catalog.providers} />
        </div>
        <div className="cv-auto">
          <Faq />
        </div>
        <div className="cv-auto">
          <CtaBand />
        </div>
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
