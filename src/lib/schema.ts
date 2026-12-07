// schema.org structured data builders (rendered as JSON-LD for rich results).
import { productPath, type Product, type Provider } from "./data";
import { abs, site } from "./site";

type Json = Record<string, unknown>;

export const organizationLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: site.name,
  url: site.url,
  logo: abs("/icon.svg"),
  sameAs: [site.telegram],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: site.telegram, availableLanguage: ["English"] },
});

export const websiteLd = (): Json => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: { "@id": abs("/#organization") },
  inLanguage: "en",
});

/** Product list for search engines — names and links only (prices are private, so no Offer data). */
export function productListLd(products: Product[], providers: Provider[], name: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: products.map((p, i) => {
      const prov = providers.find((x) => x.id === p.provider);
      return { "@type": "ListItem", position: i + 1, name: `${p.credit} ${prov?.short ?? p.provider} Credit Account`, url: abs(productPath(p)) };
    }),
  };
}

export const faqLd = (faqs: { q: string; a: string }[]): Json => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]): Json => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const articleLd = (g: { slug: string; title: string; description: string; published: string; updated: string }): Json => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: g.title,
  description: g.description,
  datePublished: g.published,
  dateModified: g.updated,
  mainEntityOfPage: abs(`/guides/${g.slug}`),
  image: abs(`/guides/${g.slug}/opengraph-image`),
  author: { "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@id": abs("/#organization") },
});
