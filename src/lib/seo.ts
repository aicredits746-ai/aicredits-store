// Per-platform landing page copy. Each page targets "buy <platform> credits" style searches
// with a unique title, H1, intro, keywords and FAQ (also emitted as FAQPage structured data).

export type PlatformSeo = {
  title: string; // <title> (≤ 60 chars ideally)
  description: string; // meta description (≤ 160 chars)
  h1: string;
  intro: string;
  keywords: string[];
  uses: string[];
  faqs: { q: string; a: string }[];
  /** Optional extra section on the platform page (e.g. Indian AWS accounts). */
  spotlight?: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    options: { name: string; tag: string; points: string[]; slug: string }[];
    tip: string;
  };
};

const common = (name: string) => [
  {
    q: `How do I pay for ${name} credits?`,
    a: "DM us on Telegram with the credit amount you need. We confirm availability and today’s price, share the payment details in the chat and deliver as soon as payment is received.",
  },
  {
    q: `What if my ${name} credit account stops working?`,
    a: "Every order is covered by our replacement guarantee. If the account or credits don’t work as described, we replace it or refund you.",
  },
];

export const platformSeo: Record<string, PlatformSeo> = {
  aws: {
    title: "Buy AWS Credits — $1K to $25K Credit Accounts",
    description:
      "Buy AWS credit accounts with $1,000, $5,000, $10,000 or $25,000 in credits at up to 60% off. Indian AWS accounts too. DM to buy.",
    h1: "Buy AWS Credits",
    intro:
      "Ready-to-use Amazon Web Services accounts preloaded with $1K, $5K, $10K or $25K in credits. Launch EC2 instances, store data in S3, run Bedrock and SageMaker models and deploy Lambda functions — for a fraction of list price.",
    keywords: ["buy aws credits", "aws credit account", "aws credits for sale", "cheap aws credits", "aws $25k credits", "aws activate credits", "aws bedrock credits", "indian aws account", "aws india account", "aws seller of record india", "aispl aws account"],
    uses: [
      "EC2 & Lightsail compute",
      "EC2 GPU instances",
      "Bedrock (Claude, Llama, Mistral)",
      "SageMaker AI & ML",
      "Lambda & serverless",
      "S3 storage & CloudFront CDN",
      "RDS, Aurora & DynamoDB databases",
      "EKS / ECS containers",
      "Redshift & Athena analytics",
      "OpenSearch & vector search",
      "SES email sending",
      "VPC, Route 53 & global networking",
    ],
    spotlight: {
      id: "indian-aws-accounts",
      eyebrow: "Made for India",
      title: "Indian AWS accounts — New & Legacy SOR",
      intro:
        "Building for Indian customers or need INR invoices? Get a verified, ready-to-use AWS account billed by the right Seller of Record (SOR) — the AWS entity that invoices you.",
      options: [
        {
          name: "New SOR",
          tag: "Billed by AWS India",
          slug: "indian-new-sor",
          points: ["INR billing with GST invoices", "Fresh, verified account — ready to use", "Ideal for Indian startups & businesses", "Delivered on Telegram after payment"],
        },
        {
          name: "Legacy SOR",
          tag: "Older account history",
          slug: "indian-legacy-sor",
          points: ["Established, older Indian account", "Useful where account age matters", "Verified before delivery", "Limited availability — ask on Telegram"],
        },
      ],
      tip: "Not sure which you need? In an existing account, check Billing → Account settings for the Seller of Record, or just message us.",
    },
    faqs: [
      {
        q: "Which AWS credit amounts are available?",
        a: "We currently offer AWS credit accounts with $1,000, $5,000, $10,000 and $25,000 in credits. Contact us on Telegram for larger or custom amounts.",
      },
      {
        q: "Which AWS services can I use the credits on?",
        a: "AWS promotional credits apply to most services including EC2, S3, Lambda, RDS, Bedrock and SageMaker. A few services such as Marketplace purchases and Reserved Instances are typically excluded.",
      },
      {
        q: "What is the AWS Seller of Record (SOR)?",
        a: "The Seller of Record is the AWS entity that bills your account. Indian accounts are billed by AWS’s Indian entity in INR with GST, while global accounts are billed by Amazon Web Services, Inc. in USD.",
      },
      {
        q: "New SOR or Legacy SOR — which Indian AWS account should I choose?",
        a: "Choose New SOR for a fresh Indian account with INR billing and GST invoices. Choose Legacy SOR if you want an older account with established history. Not sure? Message us on Telegram and we’ll help you pick.",
      },
      {
        q: "Can I add an Indian AWS account to my existing AWS Organization?",
        a: "Usually only if the seller of record matches — AWS generally doesn’t let accounts billed by different AWS entities sit in one Organization. Tell us your setup and we’ll recommend the right account.",
      },
      ...common("AWS"),
    ],
  },
  azure: {
    title: "Buy Azure Credits — $25K & $100K Accounts",
    description:
      "Buy Microsoft Azure credit accounts with $25,000 or $100,000 in credits ($350K coming soon). DM to buy, fast delivery, replacement guarantee.",
    h1: "Buy Azure Credits",
    intro:
      "High-value Microsoft Azure accounts loaded with $25K or $100K in credits — with $350K accounts coming soon. Run virtual machines, Azure OpenAI Service, AKS and Azure Functions at enterprise scale without the enterprise bill.",
    keywords: ["buy azure credits", "azure credit account", "azure credits for sale", "azure $100k credits", "azure openai credits", "microsoft azure credits", "azure sponsorship credits"],
    uses: [
      "Virtual Machines",
      "GPU VMs (NC / ND series)",
      "Azure OpenAI Service",
      "Azure AI Foundry & ML",
      "AKS (Kubernetes)",
      "Azure Functions",
      "App Service web apps",
      "Cosmos DB & Azure SQL",
      "Blob Storage & CDN",
      "Synapse & Fabric analytics",
      "Azure AI Search",
      "Azure DevOps pipelines",
    ],
    faqs: [
      {
        q: "Which Azure credit amounts are available?",
        a: "Azure credit accounts are available with $25,000 and $100,000 in credits. $350,000 accounts are coming soon — join the waitlist to be notified first.",
      },
      {
        q: "Can I use Azure credits for Azure OpenAI?",
        a: "Yes. Azure credits apply to Azure OpenAI Service as well as VMs, AKS, Functions, databases and storage, subject to the usual Azure offer terms.",
      },
      ...common("Azure"),
    ],
  },
  gcp: {
    title: "Buy Google Cloud Credits — GCP Credit Accounts",
    description:
      "Buy Google Cloud (GCP) credit accounts with $1,000 to $10,000 in credits. Use on Vertex AI, BigQuery and GKE. DM to buy.",
    h1: "Buy Google Cloud Credits",
    intro:
      "Google Cloud Platform accounts preloaded with credits for Vertex AI and Gemini, BigQuery, GKE and Compute Engine. Ideal for AI/ML training, data engineering and Kubernetes workloads.",
    keywords: ["buy google cloud credits", "gcp credits", "gcp credit account", "google cloud credits for sale", "vertex ai credits", "bigquery credits"],
    uses: [
      "Vertex AI & Gemini API",
      "Compute Engine & GPUs",
      "Cloud TPUs for ML",
      "BigQuery analytics",
      "GKE (Kubernetes)",
      "Cloud Run & Functions",
      "Cloud SQL, Spanner & Firestore",
      "Cloud Storage & CDN",
      "Vertex AI Vector Search",
      "Pub/Sub & Dataflow streaming",
      "Cloud Monitoring & Logging",
      "Global load balancing",
    ],
    faqs: [
      {
        q: "Which Google Cloud credit amounts are available?",
        a: "GCP credit accounts are currently available with $1,000, $5,000 and $10,000 in credits.",
      },
      {
        q: "Can I use GCP credits for Vertex AI and Gemini?",
        a: "Yes. Google Cloud credits can be used on Vertex AI, the Gemini API on Vertex, Compute Engine GPUs, BigQuery, GKE and most other Google Cloud services.",
      },
      ...common("Google Cloud"),
    ],
  },
  openai: {
    title: "Buy OpenAI Credits — OpenAI API Credit Accounts",
    description:
      "Buy OpenAI API credit accounts preloaded with $500 or $2,500 in credits for GPT, embeddings, images and realtime models. DM to buy.",
    h1: "Buy OpenAI API Credits",
    intro:
      "OpenAI platform accounts preloaded with API credits. Build with GPT models, embeddings, image generation, speech and the Realtime API — and pay less than topping up directly.",
    keywords: ["buy openai credits", "openai api credits", "openai credit account", "gpt api credits", "chatgpt api credits", "cheap openai credits"],
    uses: [
      "GPT chat & reasoning models",
      "Responses API & function calling",
      "Assistants & agents",
      "Embeddings",
      "Vector stores & file search",
      "Image generation",
      "Vision & image understanding",
      "Speech-to-text (Whisper)",
      "Text-to-speech (TTS)",
      "Realtime voice API",
      "Fine-tuning",
      "Batch API for bulk jobs",
    ],
    faqs: [
      {
        q: "Which OpenAI credit amounts are available?",
        a: "OpenAI credit accounts are available with $500 and $2,500 in API credits.",
      },
      {
        q: "Do OpenAI credits expire?",
        a: "Yes — OpenAI credits on these accounts are valid for the period shown on each pack (typically 6 months from delivery).",
      },
      ...common("OpenAI"),
    ],
  },
  mongodb: {
    title: "Buy MongoDB Atlas Credits — Credit Accounts",
    description:
      "Buy MongoDB Atlas credit accounts for dedicated and serverless clusters, Atlas Search and Vector Search on AWS, Google Cloud or Azure. DM to buy, fast delivery.",
    h1: "Buy MongoDB Atlas Credits",
    intro:
      "MongoDB Atlas is the multi-cloud developer data platform behind thousands of apps. Our Atlas credit accounts cover your database bill — build, run and scale document databases on AWS, Google Cloud or Azure without paying full price.",
    keywords: ["buy mongodb credits", "mongodb atlas credits", "mongodb atlas credit account", "mongodb credits for startups", "atlas vector search credits", "cheap mongodb atlas"],
    uses: [
      "Dedicated clusters (M10 – M80+)",
      "Serverless & Flex instances",
      "Atlas Search (full-text)",
      "Atlas Vector Search for AI / RAG",
      "Multi-region & multi-cloud clusters",
      "Backups & point-in-time recovery",
      "Data transfer & network peering",
      "Atlas Stream Processing",
      "Atlas Triggers & Functions",
      "Online Archive for cold data",
    ],
    faqs: [
      {
        q: "What can MongoDB Atlas credits be used for?",
        a: "Credits apply to your Atlas billing — dedicated and serverless clusters, Atlas Search, Vector Search, backups, data transfer and more, on whichever cloud (AWS, Google Cloud or Azure) hosts your cluster.",
      },
      {
        q: "Can I use Atlas credits on an existing project?",
        a: "The credits come on a ready-to-use Atlas account. You can create new projects and clusters there, and migrate data from an existing cluster using Atlas Live Migration or mongodump/mongorestore.",
      },
      {
        q: "Are MongoDB credits good for AI apps?",
        a: "Yes. Atlas Vector Search lets you store embeddings next to your application data, which makes it a popular choice for RAG and semantic search — and the credits cover it.",
      },
      ...common("MongoDB Atlas"),
    ],
  },
  claude: {
    title: "Claude API Credits — Coming Soon",
    description:
      "Claude (Anthropic API) credit accounts are coming soon to AI Credit Shop. Join the waitlist to be notified first when they launch.",
    h1: "Claude API Credits",
    intro:
      "Claude credit accounts are on the way. Join the waitlist and we’ll email you the moment they launch — waitlist members get first access to stock.",
    keywords: ["claude api credits", "anthropic api credits", "buy claude credits", "claude credits"],
    uses: ["Claude chat & reasoning", "Long-context document analysis", "Coding agents", "Tool use & agents", "Vision & PDF understanding", "Batch processing"],
    faqs: [
      {
        q: "When will Claude credits be available?",
        a: "Soon. Join the waitlist on this page and we’ll email you the moment Claude credit accounts are in stock.",
      },
      ...common("Claude"),
    ],
  },
};

export function getPlatformSeo(id: string, name: string, short: string): PlatformSeo {
  return (
    platformSeo[id] ?? {
      title: `Buy ${short} Credits — ${name} Credit Accounts`,
      description: `Buy discounted ${name} credit accounts. DM to buy, instant delivery and a replacement guarantee.`,
      h1: `Buy ${short} Credits`,
      intro: `Ready-to-use ${name} accounts preloaded with credits, at a fraction of list price.`,
      keywords: [`buy ${short.toLowerCase()} credits`, `${short.toLowerCase()} credit account`],
      uses: [],
      faqs: common(short),
    }
  );
}
