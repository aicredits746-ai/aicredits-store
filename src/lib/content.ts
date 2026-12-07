// Editorial content for comparison pages, use-case pages and the FAQ page.
// All copy is original. Edit freely — pages, sitemap and internal links pick changes up automatically.

export type PlatformProfile = {
  bestFor: string;
  ai: string;
  compute: string;
  data: string;
  ecosystem: string;
  learning: string;
  strengths: string[];
  watchOuts: string[];
};

export const profiles: Record<string, PlatformProfile> = {
  aws: {
    bestFor: "Broadest service catalogue — startups, SaaS and general production",
    ai: "Bedrock (Claude, Llama, Mistral…), SageMaker",
    compute: "EC2, Lambda, ECS / EKS, Lightsail",
    data: "S3, RDS, Aurora, DynamoDB, Redshift",
    ecosystem: "Largest community, docs and third-party tooling",
    learning: "Moderate — huge surface area",
    strengths: ["Largest range of services and regions", "Huge ecosystem, tutorials and talent pool", "Bedrock gives many AI models behind one API"],
    watchOuts: ["Pricing pages are complex — tag and monitor spend", "Many services means more to learn"],
  },
  azure: {
    bestFor: "Enterprise, Microsoft stack and Azure OpenAI",
    ai: "Azure OpenAI Service (GPT models), Azure ML, AI Foundry",
    compute: "Virtual Machines, Functions, AKS, App Service",
    data: "Blob Storage, Azure SQL, Cosmos DB, Synapse",
    ecosystem: "Deep Microsoft 365, Entra ID and .NET integration",
    learning: "Moderate — familiar for Microsoft teams",
    strengths: ["GPT models inside your own cloud tenancy", "Largest credit packs we offer ($25K–$100K)", "Natural fit for .NET, Windows and Microsoft 365 teams"],
    watchOuts: ["Some AI models need quota per region", "Portal can feel heavy for small projects"],
  },
  gcp: {
    bestFor: "Data, analytics and machine learning",
    ai: "Vertex AI, Gemini models, TPUs",
    compute: "Compute Engine, Cloud Run, GKE",
    data: "BigQuery, Cloud Storage, Spanner, Firestore",
    ecosystem: "Strong open-source roots (Kubernetes, TensorFlow)",
    learning: "Gentle — clean console and docs",
    strengths: ["BigQuery is best-in-class for analytics", "Vertex AI and Gemini for ML workloads", "Cloud Run and GKE make containers easy"],
    watchOuts: ["Smaller service catalogue than AWS", "Fewer third-party tutorials for niche services"],
  },
  openai: {
    bestFor: "Building directly on GPT models",
    ai: "GPT, reasoning models, embeddings, images, realtime voice",
    compute: "— (fully managed API)",
    data: "Files, vector stores for retrieval",
    ecosystem: "Most widely used LLM API, SDKs for every language",
    learning: "Easiest — one API key and you're building",
    strengths: ["Newest OpenAI models first", "No infrastructure to manage", "Pay per token — credits stretch far for prototypes"],
    watchOuts: ["Only OpenAI models — no general compute or hosting", "Rate limits scale with account usage tier"],
  },
  mongodb: {
    bestFor: "Document databases for apps, SaaS and AI (RAG)",
    ai: "Atlas Vector Search for embeddings & RAG",
    compute: "— (fully managed database clusters)",
    data: "Dedicated & serverless clusters, Atlas Search, backups",
    ecosystem: "Runs on AWS, Google Cloud or Azure — drivers for every language",
    learning: "Easy — flexible JSON documents, no schema migrations",
    strengths: ["Fully managed — no database ops", "Vector Search keeps embeddings next to app data", "Multi-cloud: deploy on AWS, GCP or Azure"],
    watchOuts: ["A database platform — pair it with compute credits for hosting", "Large clusters (M40+) burn credits faster"],
  },
};

export const profileRows: [string, keyof PlatformProfile][] = [
  ["Best for", "bestFor"],
  ["AI services", "ai"],
  ["Compute", "compute"],
  ["Storage & databases", "data"],
  ["Ecosystem", "ecosystem"],
  ["Learning curve", "learning"],
];

/* ───────────── X vs Y comparisons ───────────── */

export type Comparison = {
  slug: string;
  a: string;
  b: string;
  title: string;
  description: string;
  intro: string;
  chooseA: string;
  chooseB: string;
  verdict: string;
  faqs: { q: string; a: string }[];
};

export const comparisons: Comparison[] = [
  {
    slug: "aws-vs-azure",
    a: "aws",
    b: "azure",
    title: "AWS vs Azure Credits: Which Should You Buy?",
    description: "AWS vs Azure credits compared — services, AI options, credit pack sizes and validity — so you can pick the right cloud for your workload.",
    intro: "AWS and Azure are the two largest clouds. Both run almost any workload, so the right choice usually comes down to your stack, your AI plans and how many credits you need.",
    chooseA: "You want the widest choice of services, a massive ecosystem of tutorials and tools, or access to many AI models (Claude, Llama, Mistral) through Bedrock.",
    chooseB: "You build on Microsoft tech (.NET, Windows, Microsoft 365), want GPT models inside your own cloud with Azure OpenAI, or need a very large credit balance.",
    verdict: "For most startups and general workloads, AWS is the safer default. If you need GPT inside a cloud tenancy or a $25K+ balance, Azure is the stronger pick.",
    faqs: [
      { q: "Are AWS or Azure credits better value?", a: "Larger packs are generally cheaper per dollar of credit on both platforms. Message us on Telegram with the amount you need for today’s price." },
      { q: "Can I use Azure credits for OpenAI models?", a: "Yes. Azure credits can be spent on Azure OpenAI Service, which hosts GPT models inside your Azure subscription." },
    ],
  },
  {
    slug: "aws-vs-google-cloud",
    a: "aws",
    b: "gcp",
    title: "AWS vs Google Cloud Credits: Full Comparison",
    description: "Compare AWS and Google Cloud credits — compute, AI, analytics, ease of use and credit pack sizes — and find out which suits your project.",
    intro: "AWS has the biggest service catalogue; Google Cloud is known for data, analytics and a cleaner developer experience. Here's how their credits compare.",
    chooseA: "You need a specific AWS service, want the largest ecosystem, or plan to use Bedrock for multi-model AI.",
    chooseB: "Your workload is data-heavy (BigQuery), ML-focused (Vertex AI, Gemini) or container-first (Cloud Run, GKE).",
    verdict: "Pick AWS for breadth and ecosystem; pick Google Cloud for analytics, ML and a simpler developer experience.",
    faqs: [
      { q: "Is Google Cloud easier than AWS?", a: "Many developers find the Google Cloud console and docs simpler, especially for containers and data. AWS has more services, which means more to learn." },
      { q: "Which is better for machine learning?", a: "Both are strong. Google Cloud's Vertex AI and BigQuery suit data-heavy ML; AWS offers SageMaker plus many foundation models through Bedrock." },
    ],
  },
  {
    slug: "azure-vs-google-cloud",
    a: "azure",
    b: "gcp",
    title: "Azure vs Google Cloud Credits: Which Is Right for You?",
    description: "Azure vs Google Cloud credits — AI services, data tools, credit sizes and pricing compared side by side.",
    intro: "Azure leads with enterprise and OpenAI integration; Google Cloud leads with data and ML tooling. Both are excellent — here's how to choose.",
    chooseA: "You want GPT models via Azure OpenAI, integrate with Microsoft 365 / Entra ID, or need a $25K–$100K balance.",
    chooseB: "You're building analytics or ML pipelines, want Gemini models, or prefer serverless containers on Cloud Run.",
    verdict: "Azure for GPT-in-the-cloud and enterprise integration; Google Cloud for data, Gemini and developer experience.",
    faqs: [
      { q: "Which has bigger credit packs?", a: "We currently offer Azure credit accounts up to $100,000 (with $350,000 coming soon) and Google Cloud packs up to $10,000." },
      { q: "Can I run Gemini on Azure?", a: "No — Gemini models are available on Google Cloud (Vertex AI). Azure offers GPT models via Azure OpenAI plus other models in its catalogue." },
    ],
  },
  {
    slug: "openai-vs-azure",
    a: "openai",
    b: "azure",
    title: "OpenAI Credits vs Azure OpenAI: Which Should You Use?",
    description: "OpenAI API credits vs Azure credits for Azure OpenAI — model access, setup, limits and cost compared.",
    intro: "Both let you build on GPT models. The OpenAI API is the fastest way to start; Azure OpenAI runs the same model family inside a full cloud platform.",
    chooseA: "You only need the models, want the newest releases first, and prefer a single API key with zero infrastructure.",
    chooseB: "You also need VMs, databases and storage, want everything in one cloud bill, or need a much larger credit balance.",
    verdict: "Prototyping or a pure AI app: OpenAI credits. AI plus full cloud infrastructure, or very large budgets: Azure credits.",
    faqs: [
      { q: "Are the models the same?", a: "Azure OpenAI hosts OpenAI's models, but new releases sometimes reach the OpenAI API first and regional availability varies on Azure." },
      { q: "Which is cheaper per token?", a: "List prices per token are similar. The real saving comes from paying for credits at a discount — DM us for today’s price on either." },
    ],
  },
  {
    slug: "openai-vs-aws",
    a: "openai",
    b: "aws",
    title: "OpenAI Credits vs AWS Credits for AI Apps",
    description: "Should you build your AI app on OpenAI API credits or AWS credits with Bedrock? Models, flexibility and cost compared.",
    intro: "OpenAI gives you GPT models through one simple API. AWS gives you Bedrock — many foundation models — plus all the infrastructure to host your app.",
    chooseA: "GPT models are what you want and you'd rather not manage any infrastructure.",
    chooseB: "You want to mix models (Claude, Llama, Mistral, Titan) and host your backend, database and storage in the same place.",
    verdict: "OpenAI credits for the quickest path to GPT; AWS credits when you need model choice and hosting together.",
    faqs: [
      { q: "Can I use GPT models on AWS?", a: "AWS Bedrock offers a range of foundation models; the newest OpenAI models are primarily available via the OpenAI API and Azure OpenAI." },
      { q: "Can AWS credits pay for Claude?", a: "Yes — Claude models are available on AWS Bedrock and are billed to your AWS account, so AWS credits cover them." },
    ],
  },
  {
    slug: "openai-vs-google-cloud",
    a: "openai",
    b: "gcp",
    title: "OpenAI Credits vs Google Cloud Credits (Gemini)",
    description: "OpenAI API credits vs Google Cloud credits for Gemini and Vertex AI — which is better for your AI project?",
    intro: "Choosing between GPT and Gemini? OpenAI credits cover the GPT family; Google Cloud credits cover Gemini, Vertex AI and everything else on GCP.",
    chooseA: "Your app is built around GPT models and you want the simplest possible setup.",
    chooseB: "You want Gemini, need BigQuery or other data tools, or want to host your whole stack on one cloud.",
    verdict: "OpenAI for GPT-first apps; Google Cloud for Gemini plus data and hosting.",
    faqs: [
      { q: "Do Google Cloud credits cover Gemini API usage?", a: "Yes, when Gemini is used through Vertex AI on your Google Cloud project it's billed to that project, so credits apply." },
      { q: "Can I use both?", a: "Absolutely — many teams use GPT and Gemini side by side. Ask us for a bulk quote across platforms." },
    ],
  },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);

/* ───────────── Use cases ───────────── */

export type UseCase = {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  picks: { platform: string; why: string; services: string }[]; // ranked
  tips: string[];
  faqs: { q: string; a: string }[];
};

export const useCases: UseCase[] = [
  {
    slug: "ai-and-machine-learning",
    name: "AI & machine learning",
    title: "Best Cloud Credits for AI & Machine Learning",
    description: "Which cloud or AI credits are best for training, fine-tuning and running AI models? AWS, Azure, Google Cloud and OpenAI compared for ML.",
    intro: "AI workloads burn through budgets fast — GPUs and tokens add up. Credits let you experiment and ship without the bill. Here's where each platform shines.",
    picks: [
      { platform: "openai", why: "Fastest path to production-grade LLM features with no infrastructure.", services: "GPT models, embeddings, realtime, images" },
      { platform: "gcp", why: "Vertex AI, Gemini and TPUs, plus BigQuery for your training data.", services: "Vertex AI, Gemini, TPUs, BigQuery" },
      { platform: "aws", why: "Bedrock gives many foundation models; SageMaker and GPU instances for custom training.", services: "Bedrock, SageMaker, EC2 GPU" },
      { platform: "azure", why: "GPT models inside your own cloud with enterprise controls.", services: "Azure OpenAI, Azure ML, GPU VMs" },
    ],
    tips: ["Start with an API (OpenAI, Bedrock, Vertex) before renting GPUs.", "Use spot / preemptible GPUs for training jobs.", "Cache embeddings and responses to cut token spend."],
    faqs: [{ q: "Can I train models with cloud credits?", a: "Yes. Credits on AWS, Azure and Google Cloud cover GPU instances and managed ML services. GPU quota may need to be requested in the console." }],
  },
  {
    slug: "llm-apps-and-chatbots",
    name: "LLM apps & chatbots",
    title: "Best Credits for Building LLM Apps & Chatbots",
    description: "Building a chatbot, AI agent or LLM-powered SaaS? Compare OpenAI, Azure OpenAI, AWS Bedrock and Vertex AI credits.",
    intro: "Chatbots, agents and copilots live on tokens. The right credits keep your launch phase free while you find product-market fit.",
    picks: [
      { platform: "openai", why: "Simple API, the newest GPT models and great SDKs.", services: "Chat, Responses API, function calling, embeddings" },
      { platform: "azure", why: "Same GPT family, hosted in your Azure tenancy alongside your app.", services: "Azure OpenAI, App Service, Cosmos DB" },
      { platform: "aws", why: "Mix Claude, Llama and other models via Bedrock; host everything on AWS.", services: "Bedrock, Lambda, DynamoDB" },
      { platform: "gcp", why: "Gemini models with long context, plus Cloud Run for hosting.", services: "Vertex AI, Gemini, Cloud Run" },
      { platform: "mongodb", why: "Store chat history, documents and embeddings in one database with Atlas Vector Search.", services: "Atlas Vector Search, Atlas Search, clusters" },
    ],
    tips: ["Route simple queries to smaller, cheaper models.", "Stream responses for better UX.", "Log token usage per user from day one."],
    faqs: [{ q: "How long do $500 of OpenAI credits last?", a: "It depends on model and traffic. Use our credit calculator with your expected monthly spend to see how many months a pack covers." }],
  },
  {
    slug: "startups-and-saas",
    name: "Startups & SaaS",
    title: "Best Cloud Credits for Startups & SaaS",
    description: "Which cloud credits should your startup buy? AWS, Azure and Google Cloud compared for SaaS products, MVPs and scaling.",
    intro: "Early-stage teams need runway. Cloud credits remove hosting costs while you build, launch and grow.",
    picks: [
      { platform: "aws", why: "The default for SaaS — every service you'll ever need and the largest hiring pool.", services: "EC2, RDS, S3, Lambda, CloudFront" },
      { platform: "gcp", why: "Cloud Run and Firebase make shipping an MVP extremely fast.", services: "Cloud Run, Firestore, BigQuery" },
      { platform: "azure", why: "Great if you sell to enterprises or build on Microsoft tech.", services: "App Service, Azure SQL, Entra ID" },
      { platform: "mongodb", why: "A managed database that scales with your product — no DBA needed.", services: "Atlas clusters, backups, Atlas Search" },
    ],
    tips: ["Set budget alerts on day one.", "Use managed services to avoid ops work.", "Choose a pack that covers 6–12 months of runway."],
    faqs: [{ q: "Which credit amount should a startup buy?", a: "Estimate your monthly bill and multiply by the months of runway you want. Our credit calculator does this for you." }],
  },
  {
    slug: "web-hosting",
    name: "Web hosting & apps",
    title: "Best Cloud Credits for Web Hosting & Web Apps",
    description: "Host websites, APIs and web apps on cloud credits. AWS, Azure and Google Cloud compared for hosting.",
    intro: "From a single site to a high-traffic API, cloud credits cover servers, databases, storage and CDN.",
    picks: [
      { platform: "aws", why: "Lightsail for simple sites, EC2 / ECS for scale, CloudFront CDN.", services: "Lightsail, EC2, S3, CloudFront" },
      { platform: "gcp", why: "Cloud Run scales to zero — ideal for APIs and side projects.", services: "Cloud Run, Cloud SQL, Cloud CDN" },
      { platform: "azure", why: "App Service is a polished PaaS for .NET, Node and Python apps.", services: "App Service, Azure SQL, Front Door" },
      { platform: "mongodb", why: "Pair your hosting with a managed Atlas database for content, users and sessions.", services: "Atlas clusters, Atlas Search" },
    ],
    tips: ["Put static assets behind a CDN.", "Use managed databases with automated backups.", "Right-size instances after the first month."],
    faqs: [{ q: "Can I host multiple sites on one credit account?", a: "Yes — the credits apply to the whole account, so you can run as many sites and services as your balance allows." }],
  },
  {
    slug: "data-and-analytics",
    name: "Data & analytics",
    title: "Best Cloud Credits for Data & Analytics",
    description: "Run data warehouses, ETL and analytics on credits. BigQuery vs Redshift vs Synapse — which platform's credits to buy.",
    intro: "Data warehouses and pipelines are some of the most expensive cloud workloads. Credits let you query freely.",
    picks: [
      { platform: "gcp", why: "BigQuery is serverless and fast — no cluster to manage.", services: "BigQuery, Dataflow, Looker Studio" },
      { platform: "aws", why: "Redshift, Athena and Glue cover every analytics pattern.", services: "Redshift, Athena, Glue, S3" },
      { platform: "azure", why: "Synapse and Fabric integrate tightly with Power BI.", services: "Synapse, Data Factory, Power BI" },
    ],
    tips: ["Partition and cluster big tables.", "Prefer columnar formats (Parquet).", "Set per-query cost limits."],
    faqs: [{ q: "Do credits cover BigQuery?", a: "Yes. BigQuery storage and queries are billed to your Google Cloud project, so credits apply." }],
  },
  {
    slug: "kubernetes-and-containers",
    name: "Kubernetes & containers",
    title: "Best Cloud Credits for Kubernetes & Containers",
    description: "EKS vs AKS vs GKE — which cloud credits are best for running Kubernetes and containers?",
    intro: "Kubernetes clusters run 24/7, so costs compound. Credits make it painless to run staging and production clusters.",
    picks: [
      { platform: "gcp", why: "GKE Autopilot is the most hands-off managed Kubernetes.", services: "GKE, Cloud Run, Artifact Registry" },
      { platform: "aws", why: "EKS and ECS / Fargate with the biggest ecosystem of add-ons.", services: "EKS, ECS, Fargate, ECR" },
      { platform: "azure", why: "AKS has a free control plane and strong enterprise identity.", services: "AKS, Container Apps, ACR" },
    ],
    tips: ["Use autoscaling node pools.", "Run non-critical pods on spot nodes.", "Shut down dev clusters overnight."],
    faqs: [{ q: "Which managed Kubernetes is cheapest?", a: "Control-plane pricing differs slightly, but node costs dominate. With credits, pick the platform your team knows best." }],
  },
];

export const getUseCase = (slug: string) => useCases.find((u) => u.slug === slug);

/* ───────────── FAQ page ───────────── */

export const faqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Ordering",
    items: [
      { q: "How do I place an order?", a: "Open the credit pack you want, fill in your details and tap “Get price on Telegram”. Your order is pre-filled in the chat — we confirm availability, quote the price and send payment details." },
      { q: "Do I need to create an account on your website?", a: "No. There’s no sign-up. You only need a Telegram account to talk to us and an email if you want a copy of your delivery." },
      { q: "Can I order more than one credit account?", a: "Yes. Choose a quantity on the product page, or request a bulk quote for volume pricing and custom amounts." },
      { q: "Can I get a custom credit amount?", a: "Often, yes. Message us on Telegram or use the bulk quote form with the platform and amount you need." },
    ],
  },
  {
    title: "Payment",
    items: [
      { q: "Why aren’t prices listed on the website?", a: "Prices change with availability and order size, so we quote each order individually. DM us on Telegram with the platform and amount — we reply with today’s best price within 2 hours." },
      { q: "Which payment methods do you accept?", a: "USDT only, on the TRC20 (Tron), BEP20 (BNB Smart Chain) or ERC20 (Ethereum) network." },
      { q: "Which USDT network should I use?", a: "TRC20 and BEP20 have the lowest network fees. ERC20 works too but Ethereum gas fees are higher. Always send on the exact network we give you." },
      { q: "When is my payment confirmed?", a: "As soon as the transaction confirms on-chain — usually a few minutes on TRC20 and BEP20." },
      { q: "What if I send the wrong amount or network?", a: "Contact us on Telegram immediately with your transaction hash and we’ll help you sort it out." },
    ],
  },
  {
    title: "Delivery",
    items: [
      { q: "How fast is delivery?", a: "Usually within minutes of your payment confirming on-chain." },
      { q: "What do I receive?", a: "Login details for a ready-to-use account with the credit balance already applied, delivered on Telegram (and by email if you provide one)." },
      { q: "What should I do after delivery?", a: "Sign in, change the password, enable multi-factor authentication, and check the credit balance in the billing section. Then start building." },
    ],
  },
  {
    title: "Guarantee & refunds",
    items: [
      { q: "What isn’t covered?", a: "Accounts suspended because of prohibited use (spam, abuse, illegal activity) or changes you make that break the account. See our refund policy for full details." },
      { q: "How do I request a replacement?", a: "Message us on Telegram with your order reference and a short description of the issue." },
    ],
  },
  {
    title: "Platforms & credits",
    items: [
      { q: "Which platforms do you offer?", a: "AWS, Microsoft Azure, Google Cloud, OpenAI and MongoDB Atlas. Claude (Anthropic API) credits are coming soon." },
      { q: "Are you affiliated with AWS, Microsoft, Google, OpenAI or MongoDB?", a: "No. We’re an independent seller of credit accounts and aren’t affiliated with or endorsed by any cloud, database or AI provider." },
      { q: "How long are credits valid?", a: "Validity is listed on every product page — typically 12 months for cloud credits and 6 months for OpenAI credits." },
      { q: "Can I use the credits on any service?", a: "Credits apply to most usage on the platform. A few items (like marketplace purchases or support plans) may be excluded by the provider." },
    ],
  },
];

/* ───────────────────────── Customer reviews ───────────────────────── */

export type Testimonial = { quote: string; role: string; company?: string; city: string; platform: string; initials: string };

/** Real customer feedback carried over from the owner's previous storefront (bestawscredits.com). */
export const testimonials: Testimonial[] = [
  {
    quote: "Great service! Saved us a lot on our AWS bills. Highly recommend them to any Indian startup looking to manage cloud costs effectively.",
    role: "Startup Founder",
    city: "Bangalore",
    platform: "aws",
    initials: "SF",
  },
  {
    quote: "The process was seamless, and the AWS credits were delivered instantly. A reliable, trustworthy platform for buying cloud credits in India.",
    role: "CTO",
    company: "Tech Startup",
    city: "Mumbai",
    platform: "aws",
    initials: "CT",
  },
  {
    quote: "They provided exactly what we needed at a great price. Their focus on Indian startups makes a real difference — and the support was excellent.",
    role: "CEO",
    company: "SaaS Company",
    city: "Pune",
    platform: "aws",
    initials: "CE",
  },
];
