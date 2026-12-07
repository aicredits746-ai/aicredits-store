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
  price: number;
  compareAt: number | null;
  stock: number;
  validity: string;
  badge: string | null;
  comingSoon: boolean;
};

export type Catalog = { providers: Provider[]; products: Product[] };

/** "$25,000" → "25k-credits", "$2,500" → "2500-credits" */
export function creditSlug(label: string) {
  const n = Number(label.replace(/\D/g, "")) || 0;
  return `${n >= 1000 && n % 1000 === 0 ? `${n / 1000}k` : n}-credits`;
}

/** Numeric credit value, e.g. "$25,000" → 25000. */
export const creditValue = (p: Pick<Product, "credit">) => Number(p.credit.replace(/[^0-9.]/g, "")) || 0;

export const productPath = (p: Pick<Product, "provider" | "slug">) => `/credits/${p.provider}/${p.slug}`;

const P = (id: string, provider: string, title: string, credit: string, price: number, compareAt: number | null, stock: number, validity: string, badge: string | null = null, comingSoon = false): Product => ({
  id, slug: creditSlug(credit), provider, title, credit, description: "", price, compareAt, stock, validity, badge, comingSoon,
});

export const fallbackCatalog: Catalog = {
  providers: [
    { id: "aws", name: "Amazon Web Services", short: "AWS", tagline: "EC2, S3, Bedrock, Lambda & more", description: "Ready-to-use AWS credit accounts loaded with $1K to $25K — run EC2, S3, Bedrock and Lambda for a fraction of list price.", color: "#ffb547", comingSoon: false },
    { id: "azure", name: "Microsoft Azure", short: "Azure", tagline: "VMs, Azure OpenAI, Functions", description: "High-value Azure credit accounts with $25K and $100K — run VMs, Azure OpenAI and Functions at scale.", color: "#4d8bff", comingSoon: false },
    { id: "gcp", name: "Google Cloud", short: "GCP", tagline: "Compute, Vertex AI, BigQuery", description: "Google Cloud credit accounts for Vertex AI, BigQuery, GKE and Compute Engine — from $1K up to $10K.", color: "#3ec5ff", comingSoon: false },
    { id: "openai", name: "OpenAI", short: "OpenAI", tagline: "API credits for GPT models", description: "OpenAI credit accounts preloaded with API credits for GPT, embeddings, images and realtime models.", color: "#2ee6b8", comingSoon: false },
    { id: "claude", name: "Claude", short: "Claude", tagline: "Anthropic API credits", description: "Claude API credit accounts are on the way. Join the waitlist to get notified at launch.", color: "#ff8a5c", comingSoon: true },
  ],
  products: [
    P("aws-1k", "aws", "AWS Credit Account", "$1,000", 149, 199, 24, "12 months"),
    P("aws-5k", "aws", "AWS Credit Account", "$5,000", 549, 699, 15, "12 months", "Best seller"),
    P("aws-10k", "aws", "AWS Credit Account", "$10,000", 999, 1299, 8, "12 months"),
    P("aws-25k", "aws", "AWS Credit Account", "$25,000", 2199, 2899, 5, "12 months", "Best value"),
    P("azure-25k", "azure", "Azure Credit Account", "$25,000", 2299, 2999, 7, "12 months"),
    P("azure-100k", "azure", "Azure Credit Account", "$100,000", 7999, 9999, 3, "12 months", "Enterprise"),
    P("azure-350k", "azure", "Azure Credit Account", "$350,000", 0, null, 0, "12 months", null, true),
    P("gcp-1k", "gcp", "Google Cloud Credit Account", "$1,000", 139, 179, 18, "12 months"),
    P("gcp-5k", "gcp", "Google Cloud Credit Account", "$5,000", 499, 649, 9, "12 months"),
    P("gcp-10k", "gcp", "Google Cloud Credit Account", "$10,000", 899, 1199, 6, "12 months"),
    P("openai-500", "openai", "OpenAI Credit Account", "$500", 99, 129, 14, "6 months"),
    P("openai-2500", "openai", "OpenAI Credit Account", "$2,500", 449, 599, 10, "6 months", "Popular"),
  ],
};

export const faqs = [
  {
    q: "How fast is delivery?",
    a: "Your credit account details are delivered within minutes of your payment confirming on-chain. Every order is fulfilled within 8 hours at most.",
  },
  {
    q: "What does the 7-day replacement guarantee cover?",
    a: "If your credits don’t work as described within 7 days of delivery, we replace them or refund you in full. No back-and-forth.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "We accept USDT only, on the TRC20 (Tron), BEP20 (BNB Smart Chain) or ERC20 (Ethereum) network. Payments are fast, private and work from anywhere.",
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
