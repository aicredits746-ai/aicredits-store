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
  {
    q: `Can I sell my unused ${name} credits to you?`,
    a: `Yes — we buy ${name} credits and credit accounts too. Send the credit balance and expiry date on our Sell page or on Telegram and we’ll make you an offer within 2 hours.`,
  },
];

export const platformSeo: Record<string, PlatformSeo> = {
  aws: {
    title: "Buy AWS Credits — $1K to $25K Credit Accounts",
    description:
      "Buy AWS credit accounts with $1,000, $5,000, $10,000 or $25,000 in credits at up to 60% off. Use on Bedrock, Claude & Nova. DM to buy.",
    h1: "Buy AWS Credits",
    intro:
      "Ready-to-use Amazon Web Services accounts preloaded with $1K, $5K, $10K or $25K in credits. Launch EC2 instances, store data in S3, run Bedrock and SageMaker models and deploy Lambda functions — for a fraction of list price.",
    keywords: ["buy aws credits", "aws credit account", "aws credits for sale", "cheap aws credits", "aws $25k credits", "aws activate credits", "aws bedrock credits", "bedrock rpm tpm", "bedrock claude credits", "aws agentcore credits", "aws trainium credits", "amazon nova credits", "kiro credits"],
    uses: [
      "Bedrock — Claude, Llama, Nova & Mistral",
      "Bedrock high RPM / TPM throughput",
      "Bedrock AgentCore AI agents",
      "Bedrock Knowledge Bases (RAG)",
      "Kiro & Amazon Q Developer coding",
      "Amazon Nova models",
      "SageMaker AI & HyperPod training",
      "Trainium & Inferentia AI chips",
      "EC2 GPU instances (H100, H200)",
      "S3 Vectors & OpenSearch vector search",
      "Lambda & serverless",
      "EKS / ECS containers",
      "RDS, Aurora & DynamoDB databases",
      "Redshift & Athena analytics",
      "S3 storage & CloudFront CDN",
    ],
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
        q: "Can I use AWS credits for Bedrock — and what about RPM / TPM limits?",
        a: "Yes. AWS credits pay for Amazon Bedrock token usage, including Claude, Llama, Mistral and Amazon Nova models. Bedrock throughput is limited per account, region and model in requests per minute (RPM) and tokens per minute (TPM). If you need high RPM / TPM for production, tell us your target on Telegram and we’ll recommend the right account.",
      },
      {
        q: "Can I use AWS credits on the newest AI tools like AgentCore, Kiro and Trainium?",
        a: "Yes. Credits apply to your AWS bill, so they cover Bedrock AgentCore agents, Knowledge Bases, SageMaker HyperPod, Trainium and Inferentia instances, S3 Vectors and GPU instances, plus the usual EC2, S3, Lambda and databases. Marketplace purchases and Reserved Instances are typically excluded.",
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
      "Azure OpenAI — GPT & reasoning models",
      "Azure OpenAI high RPM / TPM quota",
      "Microsoft Foundry (AI Foundry)",
      "Foundry Agent Service AI agents",
      "GitHub Copilot & Azure DevOps",
      "GPU VMs (ND H100 / H200)",
      "Azure AI Search vector & RAG",
      "Virtual Machines",
      "AKS (Kubernetes)",
      "Azure Functions & Container Apps",
      "Cosmos DB & Azure SQL",
      "Microsoft Fabric analytics",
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
      {
        q: "Do Azure credits cover Microsoft Foundry and Azure OpenAI RPM / TPM quota?",
        a: "Yes. Credits pay for Azure OpenAI and Microsoft Foundry model usage. Throughput is set as a tokens-per-minute (TPM) and requests-per-minute (RPM) quota per model and region. Tell us your target and we’ll help you pick the right account.",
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
      "Gemini API on Vertex AI",
      "Gemini high RPM / TPM quota",
      "Vertex AI Agent Builder & Agent Engine",
      "Imagen & Veo image and video",
      "Gemini Code Assist coding",
      "Cloud TPUs (Trillium) for ML",
      "Compute Engine & GPUs",
      "Cloud Run with GPUs",
      "Vertex AI Vector Search",
      "BigQuery & BigQuery ML analytics",
      "GKE (Kubernetes)",
      "AlloyDB AI, Cloud SQL & Spanner",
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
      {
        q: "Can I use GCP credits for Gemini, Veo and Vertex AI Agent Builder?",
        a: "Yes. Google Cloud credits cover Gemini on Vertex AI, Imagen and Veo, Vertex AI Agent Builder and Agent Engine, Cloud TPUs and GPUs. Gemini throughput is set by per-project RPM / TPM quotas — message us if you need high limits.",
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
      "GPT & reasoning models",
      "Higher RPM / TPM usage tiers",
      "Responses API & function calling",
      "Agents SDK & AI agents",
      "Codex coding agent",
      "Realtime voice API",
      "Image generation (gpt-image)",
      "Sora video generation",
      "Embeddings",
      "Vector stores & file search",
      "Speech-to-text & text-to-speech",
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
      {
        q: "Do OpenAI credits work with Codex, the Agents SDK and Sora?",
        a: "Yes. API credits are spent on any paid API usage — GPT and reasoning models, the Responses API, Agents SDK, Codex, Realtime voice, image and video generation. Your RPM / TPM rate limits depend on the account’s usage tier.",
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
      "Atlas Vector Search for AI / RAG",
      "Voyage AI embeddings & reranking",
      "MongoDB MCP Server for AI agents",
      "Dedicated clusters (M10 – M80+)",
      "Serverless & Flex instances",
      "Atlas Search (full-text)",
      "Atlas Stream Processing",
      "Multi-region & multi-cloud clusters",
      "Backups & point-in-time recovery",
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
