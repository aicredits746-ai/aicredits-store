// Shared types + fallback catalog. Real data comes from Supabase (see lib/catalog.ts);
// this fallback is only used when Supabase env vars aren't configured yet.

export type Provider = {
  id: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  color: string;
  comingSoon: boolean;
};

export type Product = {
  id: string;
  slug: string;
  provider: string;
  title: string;
  credit: string;
  description: string;
  /** Availability only — prices and stock counts are never sent to the browser. */
  inStock: boolean;
  validity: string;
  badge: string | null;
  comingSoon: boolean;
};

export type Catalog = { providers: Provider[]; products: Product[] };

/** "$25,000" → "25k-credits", "$2,500" → "2500-credits", "New SOR" → "new-sor" */
export function creditSlug(label: string) {
  const n = Number(label.replace(/\D/g, "")) || 0;
  if (!n) return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "account";
  return `${n >= 1000 && n % 1000 === 0 ? `${n / 1000}k` : n}-credits`;
}

/** Numeric credit value, e.g. "$25,000" → 25000. */
export const creditValue = (p: Pick<Product, "credit">) => Number(p.credit.replace(/[^0-9.]/g, "")) || 0;

/** Compact credit label: 25000 → "$25K", 2500 → "$2.5K", 500 → "$500". */
export const shortCredit = (n: number) => (n >= 1000 ? `$${+(n / 1000).toFixed(1)}K` : `$${n}`);

/** Credit range for a set of packs, e.g. "$1K – $25K" (null when empty). */
export function creditRange(products: Pick<Product, "credit">[]) {
  const v = products.map(creditValue).filter((n) => n > 0);
  if (!v.length) return null;
  const lo = Math.min(...v);
  const hi = Math.max(...v);
  return lo === hi ? shortCredit(lo) : `${shortCredit(lo)} – ${shortCredit(hi)}`;
}

/** Credit packs have a "$" amount; other products (e.g. Indian AWS accounts) are whole accounts. */
export const isCreditPack = (p: Pick<Product, "credit">) => creditValue(p) > 0;

/** Display name: "$5,000 AWS Credit Account" or "Indian AWS Account — New SOR". */
export const productName = (p: Pick<Product, "credit" | "title">, short: string) =>
  isCreditPack(p) ? `${p.credit} ${short} Credit Account` : `${p.title} — ${p.credit}`;

export const productPath = (p: Pick<Product, "provider" | "slug">) => `/credits/${p.provider}/${p.slug}`;

// Whole-account product (no credit amount), with an explicit slug.
const A = (id: string, provider: string, title: string, label: string, slug: string, description: string, badge: string | null = null): Product => ({
  id, slug, provider, title, credit: label, description, inStock: true, validity: "", badge, comingSoon: false,
});

const P = (id: string, provider: string, title: string, credit: string, validity: string, badge: string | null = null, comingSoon = false): Product => ({
  id, slug: creditSlug(credit), provider, title, credit, description: "", inStock: !comingSoon, validity, badge, comingSoon,
});

export const fallbackCatalog: Catalog = {
  providers: [
    { id: "aws", name: "Amazon Web Services", short: "AWS", tagline: "EC2, S3, Bedrock, Lambda & more", description: "Ready-to-use AWS credit accounts loaded with $1K to $25K — run EC2, S3, Bedrock and Lambda for a fraction of list price.", color: "#ffb547", comingSoon: false },
    { id: "azure", name: "Microsoft Azure", short: "Azure", tagline: "VMs, Azure OpenAI, Functions", description: "High-value Azure credit accounts with $25K and $100K — run VMs, Azure OpenAI and Functions at scale.", color: "#4d8bff", comingSoon: false },
    { id: "gcp", name: "Google Cloud", short: "GCP", tagline: "Compute, Vertex AI, BigQuery", description: "Google Cloud credit accounts for Vertex AI, BigQuery, GKE and Compute Engine — from $1K up to $10K.", color: "#3ec5ff", comingSoon: false },
    { id: "openai", name: "OpenAI", short: "OpenAI", tagline: "API credits for GPT models", description: "OpenAI credit accounts preloaded with API credits for GPT, embeddings, images and realtime models.", color: "#2ee6b8", comingSoon: false },
    { id: "mongodb", name: "MongoDB Atlas", short: "MongoDB", tagline: "Atlas clusters, Search, Vector Search", description: "MongoDB Atlas credits for dedicated and serverless clusters, Atlas Search, Vector Search and backups — on AWS, Google Cloud or Azure.", color: "#00ed64", comingSoon: false },
    { id: "claude", name: "Claude", short: "Claude", tagline: "Anthropic API credits", description: "Claude API credit accounts are on the way. Join the waitlist to get notified at launch.", color: "#ff8a5c", comingSoon: true },
  ],
  products: [
    P("aws-1k", "aws", "AWS Credit Account", "$1,000", "12 months"),
    P("aws-5k", "aws", "AWS Credit Account", "$5,000", "12 months", "Best seller"),
    P("aws-10k", "aws", "AWS Credit Account", "$10,000", "12 months"),
    P("aws-25k", "aws", "AWS Credit Account", "$25,000", "12 months", "Best value"),
    A("aws-in-new", "aws", "Indian AWS Account", "New SOR", "indian-new-sor", "Verified Indian AWS account billed by AWS India — INR invoices with GST, ready to use.", "India"),
    A("aws-in-legacy", "aws", "Indian AWS Account", "Legacy SOR", "indian-legacy-sor", "Verified older Indian AWS account with established history. Limited availability.", "Limited"),
    P("azure-25k", "azure", "Azure Credit Account", "$25,000", "12 months"),
    P("azure-100k", "azure", "Azure Credit Account", "$100,000", "12 months", "Enterprise"),
    P("azure-350k", "azure", "Azure Credit Account", "$350,000", "12 months", null, true),
    P("gcp-1k", "gcp", "Google Cloud Credit Account", "$1,000", "12 months"),
    P("gcp-5k", "gcp", "Google Cloud Credit Account", "$5,000", "12 months"),
    P("gcp-10k", "gcp", "Google Cloud Credit Account", "$10,000", "12 months"),
    P("openai-500", "openai", "OpenAI Credit Account", "$500", "6 months"),
    P("openai-2500", "openai", "OpenAI Credit Account", "$2,500", "6 months", "Popular"),
    P("mongodb-1k", "mongodb", "MongoDB Atlas Credit Account", "$1,000", "12 months"),
    P("mongodb-5k", "mongodb", "MongoDB Atlas Credit Account", "$5,000", "12 months", "Popular"),
    P("mongodb-10k", "mongodb", "MongoDB Atlas Credit Account", "$10,000", "12 months"),
  ],
};

export const faqs = [
  {
    q: "How fast is delivery?",
    a: "Your credit account details are delivered within minutes of your payment being received.",
  },
  {
    q: "How do I place an order?",
    a: "Tap Buy or DM on any pack — your order is pre-filled in Telegram. We confirm availability and today’s price, share the payment details in the chat and deliver right after.",
  },
  {
    q: "What exactly do I receive?",
    a: "A ready-to-use cloud or AI account with the credit balance already applied. You get the login details by email and can start using the credits immediately — no setup or approval needed.",
  },
  {
    q: "When will Claude credits be available?",
    a: "Claude (Anthropic API) credits are coming soon. Join the waitlist and we’ll notify you the moment they go live.",
  },
  {
    q: "Can I buy in bulk for my team?",
    a: "Yes. Contact us on Telegram for bulk pricing, custom credit amounts and dedicated account support.",
  },
];
