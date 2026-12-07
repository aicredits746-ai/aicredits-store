// SEO guides. Each targets a search query, answers it properly, and links to the relevant credits page.
// Add a new guide by appending to this array — it's picked up by /guides, the sitemap and internal links automatically.

export type GuideSection = { h: string; p?: string[]; list?: string[] };
export type Guide = {
  slug: string;
  title: string; // H1 + <title>
  description: string; // meta description
  keywords: string[];
  platform?: string; // related credits page (aws, azure, gcp, openai, claude)
  published: string; // ISO date
  updated: string; // ISO date
  readMins: number;
  intro: string;
  sections: GuideSection[];
  faqs?: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-to-buy-aws-credits",
    title: "How to Buy AWS Credits: The Complete Guide",
    description:
      "Every way to get AWS credits — startup programs, promotions and ready-to-use AWS credit accounts — and how to choose the right option for your workload.",
    keywords: ["how to buy aws credits", "buy aws credits", "aws credit account", "aws promotional credits", "aws credits for startups"],
    platform: "aws",
    published: "2026-12-01",
    updated: "2026-12-07",
    readMins: 6,
    intro:
      "AWS credits let you run EC2, S3, Lambda, Bedrock and most other AWS services without paying list price out of pocket. This guide explains how AWS credits work, the main ways to get them, and how to pick the fastest route for your team.",
    sections: [
      {
        h: "What are AWS credits?",
        p: [
          "AWS promotional credits are a balance applied to an AWS account that is automatically used to pay eligible service charges. As you use EC2, S3, RDS or Bedrock, the cost is deducted from the credit balance before anything is charged to your card.",
          "Credits usually have an expiry date and may exclude a few charge types — for example AWS Marketplace purchases, Reserved Instance upfront fees or certain support plans. Always check the credit terms shown in the Billing console under “Credits”.",
        ],
      },
      {
        h: "The main ways to get AWS credits",
        list: [
          "Startup programs — AWS runs programs for early-stage companies, often through accelerators and VC partners. Credits can be generous, but approval is selective and can take weeks.",
          "Events and promotions — hackathons, workshops and AWS events sometimes hand out small amounts of credit.",
          "Partner and education programs — available to specific organisations, schools and partners.",
          "Ready-to-use AWS credit accounts — accounts that already have a credit balance applied, delivered instantly. This is the fastest option when you need credits now, without applications or eligibility checks.",
        ],
      },
      {
        h: "How to choose the right credit amount",
        p: [
          "Start from your current or forecast monthly bill. Open AWS Cost Explorer, look at the last three months and multiply your average monthly spend by the number of months you want covered — then add a 20–30% buffer for growth and experiments.",
        ],
        list: [
          "$1,000 — side projects, MVPs, staging environments and small Lambda/S3 workloads.",
          "$5,000 — production apps with a few EC2 instances, managed databases and moderate traffic.",
          "$10,000 — growing SaaS products, data pipelines and early AI/ML experimentation.",
          "$25,000 — GPU training runs, Bedrock-heavy AI features and larger production estates.",
        ],
      },
      {
        h: "How buying an AWS credit account works",
        list: [
          "Pick the credit amount that matches your forecast.",
          "Pay in USDT (TRC20, BEP20 or ERC20).",
          "Receive the account login details, usually within minutes of payment confirming.",
          "Sign in, secure the account (change the password, enable MFA) and start deploying.",
        ],
      },
      {
        h: "Tips to make your AWS credits last longer",
        list: [
          "Set an AWS Budget with email alerts at 50%, 80% and 100% of your credit balance.",
          "Right-size instances and switch to Graviton (ARM) where your stack supports it.",
          "Use Spot Instances for batch jobs, CI and fault-tolerant workloads.",
          "Turn off idle dev/staging resources outside working hours.",
          "Move infrequently accessed S3 data to cheaper storage classes with lifecycle rules.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use AWS credits for Bedrock and SageMaker?",
        a: "In most cases yes — AWS promotional credits apply to most usage-based services, including Bedrock and SageMaker. Some charge types such as Marketplace purchases are typically excluded.",
      },
      {
        q: "Do AWS credits expire?",
        a: "Yes. Every credit balance has an expiry date, which you can see in the AWS Billing console under Credits. Our AWS credit accounts state the validity on each pack.",
      },
    ],
  },
  {
    slug: "reduce-aws-bill",
    title: "How to Reduce Your AWS Bill: 10 Proven Ways",
    description:
      "Practical ways to cut AWS costs — right-sizing, Savings Plans, Spot, storage tiers, data transfer and using AWS credits — with the quickest wins first.",
    keywords: ["reduce aws bill", "aws cost optimization", "lower aws costs", "save money on aws", "aws credits"],
    platform: "aws",
    published: "2026-12-02",
    updated: "2026-12-07",
    readMins: 7,
    intro:
      "Most AWS bills carry 20–40% waste: oversized instances, forgotten resources and data stored in the wrong tier. Here are ten proven ways to bring your bill down, ordered from quickest win to biggest long-term saving.",
    sections: [
      {
        h: "1. Find out where the money goes",
        p: ["Open Cost Explorer, group by service and then by usage type. Tag resources by team, project and environment so you can see which workloads cost the most. You can’t optimise what you can’t see."],
      },
      { h: "2. Delete idle and orphaned resources", p: ["Unattached EBS volumes, old snapshots, idle load balancers, unused Elastic IPs and forgotten test instances quietly add up. Review them monthly."] },
      { h: "3. Right-size instances", p: ["Use Compute Optimizer recommendations. Many instances run at under 20% CPU — dropping one size often halves the cost with no visible impact."] },
      { h: "4. Switch to Graviton", p: ["ARM-based Graviton instances typically deliver better price-performance than comparable x86 instances for many common workloads."] },
      { h: "5. Use Spot for interruptible work", p: ["Spot Instances are heavily discounted spare capacity. They’re ideal for CI runners, batch processing, rendering and stateless workers."] },
      { h: "6. Commit with Savings Plans", p: ["For steady baseline usage, Compute Savings Plans lower your hourly rate in exchange for a 1- or 3-year commitment."] },
      { h: "7. Tier your storage", p: ["Apply S3 lifecycle rules to move old objects to Infrequent Access or Glacier classes, and switch gp2 volumes to gp3."] },
      { h: "8. Watch data transfer", p: ["Cross-AZ and internet egress charges surprise many teams. Use VPC endpoints, keep chatty services in the same AZ and put CloudFront in front of public assets."] },
      { h: "9. Schedule non-production environments", p: ["Shutting down dev and staging outside business hours cuts their cost by roughly two-thirds."] },
      {
        h: "10. Pay with AWS credits",
        p: [
          "After optimising, the remaining bill can be covered with AWS credits. A ready-to-use AWS credit account lets you run the same workloads while paying significantly less than list price.",
        ],
      },
    ],
  },
  {
    slug: "azure-credits-guide",
    title: "Azure Credits Explained: How They Work and How to Get Them",
    description:
      "How Microsoft Azure credits work, what they cover (including Azure OpenAI), the ways to get them and how to choose between $25K and $100K credit accounts.",
    keywords: ["azure credits", "buy azure credits", "azure credit account", "azure openai credits", "azure credits for startups"],
    platform: "azure",
    published: "2026-12-03",
    updated: "2026-12-07",
    readMins: 5,
    intro:
      "Azure credits are a prepaid balance on an Azure subscription that pays for eligible services such as virtual machines, AKS, Functions, databases and Azure OpenAI Service. Here’s how they work and how to get them quickly.",
    sections: [
      {
        h: "How Azure credits work",
        p: [
          "Credits are applied to a subscription and consumed as you use eligible services. You can track the remaining balance and expiry in Cost Management + Billing. When credits run out or expire, usage is either billed to a payment method or the subscription is disabled, depending on the offer.",
        ],
      },
      {
        h: "What you can use Azure credits on",
        list: ["Virtual Machines and VM Scale Sets", "Azure OpenAI Service", "Azure Kubernetes Service (AKS)", "App Service and Azure Functions", "Azure SQL, Cosmos DB and PostgreSQL", "Blob Storage, CDN and networking"],
      },
      {
        h: "Ways to get Azure credits",
        list: [
          "Startup programs run by Microsoft — valuable but selective, with an application process.",
          "Free account and student offers — small amounts, mainly for learning.",
          "Ready-to-use Azure credit accounts — high-value accounts ($25K or $100K) delivered instantly, with no application.",
        ],
      },
      {
        h: "$25K or $100K: which Azure credit account?",
        p: [
          "A $25K account suits a production SaaS app, a few AKS clusters or moderate Azure OpenAI usage. Choose $100K for GPU-heavy AI workloads, large data platforms or when you need a long runway. $350K accounts are coming soon for enterprise-scale needs.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use Azure credits for Azure OpenAI?", a: "Yes — Azure OpenAI Service usage is billed through your Azure subscription, so it can be paid with Azure credits subject to the offer terms." },
    ],
  },
  {
    slug: "google-cloud-credits-guide",
    title: "Google Cloud Credits: How to Get GCP Credits for AI and Data",
    description:
      "How Google Cloud (GCP) credits work, which services they cover — Vertex AI, BigQuery, GKE, Compute Engine — and the fastest ways to get them.",
    keywords: ["google cloud credits", "gcp credits", "buy gcp credits", "vertex ai credits", "google cloud credits for startups"],
    platform: "gcp",
    published: "2026-12-04",
    updated: "2026-12-07",
    readMins: 5,
    intro:
      "Google Cloud credits pay for usage on a GCP billing account — from Compute Engine GPUs to Vertex AI, Gemini and BigQuery. This guide covers how they work and how to get them without waiting on program approvals.",
    sections: [
      {
        h: "How GCP credits work",
        p: [
          "Credits are attached to a Cloud Billing account and automatically applied to eligible charges across the projects linked to it. You can see balances and expiry dates under Billing → Credits.",
        ],
      },
      {
        h: "Best uses for Google Cloud credits",
        list: ["Vertex AI and the Gemini API on Vertex", "Compute Engine, including GPU instances", "BigQuery analytics and data warehousing", "GKE (Kubernetes) clusters", "Cloud Run, Cloud Functions and Cloud Storage"],
      },
      {
        h: "Ways to get GCP credits",
        list: [
          "New-customer free trial credits — useful for evaluation, but small and short-lived.",
          "Google’s startup programs — larger amounts for eligible startups, with an application and review.",
          "Ready-to-use GCP credit accounts — $1K to $10K accounts delivered instantly.",
        ],
      },
      {
        h: "Making GCP credits go further",
        list: ["Use committed use discounts for steady workloads", "Pick Spot VMs for batch and training jobs that can be interrupted", "Set budget alerts on the billing account", "Partition and cluster BigQuery tables to scan less data"],
      },
    ],
  },
  {
    slug: "openai-api-credits-guide",
    title: "OpenAI API Credits: How They Work and How to Buy Them",
    description:
      "How OpenAI API credits and prepaid billing work, what they can be used for, how to estimate usage, and how to buy OpenAI credit accounts.",
    keywords: ["openai api credits", "buy openai credits", "openai credit account", "gpt api credits", "openai prepaid credits"],
    platform: "openai",
    published: "2026-12-05",
    updated: "2026-12-07",
    readMins: 5,
    intro:
      "The OpenAI API is billed per token (and per image, minute of audio, etc.). Prepaid credits are drawn down as you call the API. Here’s how credits work, how to estimate how much you need, and how to get them.",
    sections: [
      {
        h: "How OpenAI API credits work",
        p: [
          "API usage is metered per request — mostly by input and output tokens for text models. With prepaid billing, usage is deducted from your credit balance; when it reaches zero, API calls stop until more credit is added. Credits typically carry an expiry date.",
          "Note that API credits are separate from ChatGPT subscriptions — a ChatGPT Plus plan does not include API usage.",
        ],
      },
      {
        h: "Estimating how many credits you need",
        list: [
          "Measure the average tokens per request (input + output) in a test run.",
          "Multiply by expected requests per day and by the model’s per-token price from OpenAI’s pricing page.",
          "Add headroom for retries, longer prompts and growth.",
        ],
      },
      {
        h: "Ways to reduce OpenAI API costs",
        list: ["Use smaller models for simple tasks and route only hard ones to larger models", "Cache and reuse responses for repeated prompts", "Trim system prompts and conversation history", "Use the Batch API for non-urgent jobs", "Set usage limits and alerts in the dashboard"],
      },
      {
        h: "Buying an OpenAI credit account",
        p: ["Our OpenAI credit accounts come preloaded with $500 or $2,500 in API credits, delivered within minutes of payment, so you can start building immediately."],
      },
    ],
  },
  {
    slug: "pay-with-usdt-trc20-bep20-erc20",
    title: "How to Pay with USDT: TRC20 vs BEP20 vs ERC20",
    description:
      "The difference between USDT on TRC20 (Tron), BEP20 (BNB Smart Chain) and ERC20 (Ethereum), which network to choose, fees, and how to send a payment safely.",
    keywords: ["usdt trc20 vs erc20", "usdt bep20", "pay with usdt", "how to send usdt", "usdt network fees"],
    published: "2026-12-06",
    updated: "2026-12-07",
    readMins: 4,
    intro:
      "We accept USDT on three networks: TRC20, BEP20 and ERC20. They’re the same dollar-pegged stablecoin, but they run on different blockchains — with different fees and speeds. Here’s how to choose and pay safely.",
    sections: [
      {
        h: "The three USDT networks",
        list: [
          "TRC20 (Tron) — very low fees (paid in TRX or energy) and fast confirmations. The most popular choice for payments.",
          "BEP20 (BNB Smart Chain) — low fees paid in BNB and fast confirmations. Convenient if your funds are on Binance or a BNB-compatible wallet.",
          "ERC20 (Ethereum) — the most widely supported, but network fees (gas, paid in ETH) can be significantly higher, especially when the network is busy.",
        ],
      },
      {
        h: "Which network should you use?",
        p: ["For most payments, TRC20 or BEP20 is cheapest and fastest. Choose ERC20 if your USDT is already on Ethereum and moving it would cost more than the gas fee."],
      },
      {
        h: "How to pay safely",
        list: [
          "Choose the network at checkout — we’ll send a payment address for that exact network.",
          "In your wallet or exchange, select the SAME network when withdrawing. Sending on the wrong network can permanently lose funds.",
          "Copy-paste the address and double-check the first and last characters.",
          "Make sure you have enough TRX, BNB or ETH to cover the network fee.",
          "Send the exact amount and share the transaction hash with us on Telegram.",
        ],
      },
    ],
    faqs: [
      { q: "How long does a USDT payment take to confirm?", a: "TRC20 and BEP20 payments usually confirm within a minute or two. ERC20 can take longer when Ethereum is congested." },
      { q: "What happens if I send on the wrong network?", a: "Funds sent on a different network than the address supports may not be recoverable. Always select the same network you chose at checkout." },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const guidesFor = (platform: string) => guides.filter((g) => g.platform === platform);
