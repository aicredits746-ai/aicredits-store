export const site = {
  name: "AI Credit Shop",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aicreditshop.com").replace(/\/$/, ""),
  title: "Buy AWS, Azure, Google Cloud & OpenAI Credits | AI Credit Shop",
  description:
    "Buy discounted AWS, Azure, Google Cloud, OpenAI & MongoDB credit accounts — $1K to $100K in credits. DM to buy, instant delivery. We buy unused credits too.",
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
    "mongodb atlas credits",
    "buy mongodb credits",
    "claude api credits",
    "sell aws credits",
    "sell cloud credits",
    "sell unused credits",
  ],
};

/** Default pre-filled Telegram message. */
export const TG_DEFAULT = "Hi! I'm interested in buying cloud / AI credits from AI Credit Shop.";

/** Telegram chat link with a pre-filled message (falls back to t.me when no username is set). */
export const tgLink = (text: string = TG_DEFAULT) =>
  site.telegramUser ? `https://t.me/${site.telegramUser}?text=${encodeURIComponent(text)}` : "https://t.me/";

/** Titles longer than ~45 chars skip the " | AI Credit Shop" suffix so search results don't truncate them. */
export const fitTitle = (t: string) => (t.length > 45 ? { absolute: t } : t);

export const abs = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
