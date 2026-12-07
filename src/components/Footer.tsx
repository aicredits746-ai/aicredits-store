import { ArrowRight, Send } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { AlertsForm, TelegramLink } from "./LeadForms";

export function CtaBand() {
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24">
      <Reveal className="ring-glow relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden className="absolute inset-0">
          <div className="bg-grid absolute inset-0" />
          <div className="absolute -bottom-32 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-lime/30 via-teal/30 to-sky/30 blur-[90px]" />
        </div>
        <div className="relative">
          <h2 className="font-display mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Stop overpaying for <span className="text-gradient">cloud &amp; AI credits</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60 sm:text-lg">
            Join thousands of teams running on discounted credits. Delivered in minutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]">
              Get credits now <ArrowRight className="size-4" />
            </Link>
            <TelegramLink label="cta_band" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-7 py-4 font-medium text-white transition hover:bg-white/5">
              <Send className="size-4" /> Talk to us
            </TelegramLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const cols = [
    {
      title: "Credits",
      links: [
        { label: "AWS credits", href: "/credits/aws" },
        { label: "Indian AWS accounts", href: "/credits/aws#indian-aws-accounts" },
        { label: "Azure credits", href: "/credits/azure" },
        { label: "Google Cloud credits", href: "/credits/gcp" },
        { label: "OpenAI credits", href: "/credits/openai" },
        { label: "MongoDB Atlas credits", href: "/credits/mongodb" },
        { label: "Claude credits (soon)", href: "/credits/claude" },
      ],
    },
    {
      title: "Guides",
      links: [
        { label: "How to buy AWS credits", href: "/guides/how-to-buy-aws-credits" },
        { label: "Reduce your AWS bill", href: "/guides/reduce-aws-bill" },
        { label: "Azure credits explained", href: "/guides/azure-credits-guide" },
        { label: "OpenAI API credits guide", href: "/guides/openai-api-credits-guide" },
        { label: "Pay with USDT", href: "/guides/pay-with-usdt-trc20-bep20-erc20" },
        { label: "All guides", href: "/guides" },
        { label: "AWS vs Azure", href: "/compare/aws-vs-azure" },
        { label: "Best credits for AI", href: "/use-cases/ai-and-machine-learning" },
        { label: "Credit calculator", href: "/tools/credit-calculator" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "All credit packs", href: "/products" },
        { label: "Compare platforms", href: "/compare" },
        { label: "About us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Use cases", href: "/use-cases" },
        { label: "FAQ", href: "/faq" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Refund Policy", href: "/refund-policy" },
      ],
    },
  ];
  return (
    <footer className="border-t border-white/[0.06] px-5 pt-14 pb-10 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
        <div className="space-y-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-white/60">
              Discounted AWS, Azure, Google Cloud, OpenAI &amp; MongoDB credit accounts from $1K to $100K. Paid in USDT, delivered instantly.
            </p>
          </div>
          <div className="max-w-sm">
            <AlertsForm />
          </div>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <div className="text-sm font-semibold text-white">{c.title}</div>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/60 transition hover:text-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
              {c.title === "Company" && (
                <li>
                  <TelegramLink label="footer" className="text-sm text-white/60 transition hover:text-lime">
                    Contact on Telegram
                  </TelegramLink>
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-white/50 sm:flex-row">
        <span>© 2026 AI Credit Shop. All rights reserved.</span>
        <span>Independent reseller. Not affiliated with AWS, Microsoft, Google, OpenAI or Anthropic.</span>
      </div>
    </footer>
  );
}
