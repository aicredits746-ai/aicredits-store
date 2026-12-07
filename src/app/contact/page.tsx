import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, RefreshCcw, Users } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { site } from "@/lib/site";
import { PageShell } from "@/components/PageShell";
import { QuoteForm, TelegramLink } from "@/components/LeadForms";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name} on Telegram for orders, bulk quotes and support. Fast replies, every day.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact ${site.name}`, url: "/contact" },
};

export default async function ContactPage() {
  const { providers } = await getCatalog();
  const topics = [
    { icon: Users, t: "Bulk & agency orders", d: "Need several accounts or a custom amount? Use the form below or message us for volume pricing." },
    { icon: RefreshCcw, t: "Support & replacements", d: "Send your order reference and a short description of the issue. Replacements are covered by our replacement guarantee." },
    { icon: Clock, t: "Response times", d: "Telegram is fastest — usually within minutes during the day. Form and email replies within a few hours." },
  ];
  return (
    <PageShell
      crumbs={[{ name: "Contact", path: "/contact" }]}
      title={<>Talk <span className="text-gradient">to us</span></>}
      intro={<p>Questions before you buy, help with an order, or a bulk quote — we’re here.</p>}
    >
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <TelegramLink label="contact_card" className="group glass flex items-center gap-5 rounded-3xl p-6 transition hover:border-lime/40">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lime/10 text-lime"><MessageCircle className="size-7" /></span>
          <span>
            <span className="block font-display text-xl font-semibold text-white">Telegram</span>
            <span className="block text-sm text-white/60">{site.telegramUser ? `@${site.telegramUser}` : "Chat with us"} · fastest response</span>
          </span>
        </TelegramLink>
        {site.email ? (
          <a href={`mailto:${site.email}`} className="glass flex items-center gap-5 rounded-3xl p-6 transition hover:border-white/25">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sky/10 text-sky"><Mail className="size-7" /></span>
            <span>
              <span className="block font-display text-xl font-semibold text-white">Email</span>
              <span className="block text-sm text-white/60">{site.email} · replies within a few hours</span>
            </span>
          </a>
        ) : (
          <div className="glass flex items-center gap-5 rounded-3xl p-6">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sky/10 text-sky"><Mail className="size-7" /></span>
            <span>
              <span className="block font-display text-xl font-semibold text-white">Prefer a form?</span>
              <span className="block text-sm text-white/60">Send us a message below — we’ll reply by email or Telegram.</span>
            </span>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {topics.map((t) => (
          <div key={t.t} className="rounded-3xl border border-white/[0.08] bg-white/[0.015] p-6">
            <t.icon className="size-5 text-teal" />
            <h2 className="mt-3 font-display text-lg font-semibold text-white">{t.t}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">{t.d}</p>
          </div>
        ))}
      </div>

      <section className="glass mx-auto mt-12 mb-20 max-w-2xl rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">Send us a message</h2>
        <p className="mt-1 mb-6 text-sm text-white/60">Tell us what you need — platform, amount and quantity — and we’ll get back to you.</p>
        <QuoteForm platforms={providers.filter((p) => !p.comingSoon)} />
      </section>
    </PageShell>
  );
}
