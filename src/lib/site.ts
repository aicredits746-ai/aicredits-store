export const site = {
  name: "AI Credit Shop",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aicreditshop.com").replace(/\/$/, ""),
  title: "Buy AWS, Azure, Google Cloud & OpenAI Credits | AI Credit Shop",
  description:
    "Buy discounted AWS, Azure, Google Cloud, OpenAI and MongoDB Atlas credit accounts — from $1K to $100K in credits. Pay with crypto, instant delivery, 7-day replacement guarantee.",
  // Set NEXT_PUBLIC_TELEGRAM_USERNAME (without @) in .env.local — all "Contact" and checkout buttons use it.
  telegramUser: process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? "",
  // Optional support email shown on the contact page (NEXT_PUBLIC_SUPPORT_EMAIL).
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "",
  get telegram() {
    return this.telegramUser ? `https://t.me/${this.telegramUser}` : "https://t.me/";
  },
  keywords: [
    "buy aws credits",
    "aws credit account",
    "aws credits for sale",
    "buy azure credits",
    "azure credit account",
    "buy google cloud credits",
    "gcp credits",
    "buy openai credits",
    "openai api credits",
    "cloud credits",
    "discounted cloud credits",
    "buy cloud credits with crypto",
    "mongodb atlas credits",
    "buy mongodb credits",
    "claude api credits",
  ],
};

export const abs = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
