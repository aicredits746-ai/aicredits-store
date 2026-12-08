import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Bolt, LifeBuoy, MessageCircle, ShieldCheck, Target } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CtaBand } from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} sells ready-to-use AWS, Azure, Google Cloud, OpenAI and MongoDB credit accounts. Ordered on Telegram, delivered fast, with a replacement guarantee.`,
  alternates: { canonical: "/about" },
  openGraph: { images: ["/opengraph-image"], title: `About ${site.name}`, url: "/about" },
};

const values = [
  { icon: Target, t: "Just the credits", d: "We don’t sell hosting or resell cloud services — only ready-to-use credit accounts, so you can build on the platform you already trust." },
  { icon: BadgeCheck, t: "Checked before delivery", d: "Every account is checked for a working login and the advertised credit balance before it’s handed over." },
  { icon: Bolt, t: "Fast delivery", d: "Most orders are delivered within minutes of payment confirming." },
  { icon: ShieldCheck, t: "Replacement guarantee", d: "If an account doesn’t work as described, we replace it or refund you." },
  { icon: MessageCircle, t: "Simple ordering", d: "DM us on Telegram — no sign-up, no carts, no paperwork." },
  { icon: LifeBuoy, t: "Real humans on Telegram", d: "Talk to us before, during and after your order. Bulk and custom orders welcome." },
];

export default function AboutPage() {
  return (
    <PageShell
      crumbs={[{ name: "About", path: "/about" }]}
      title={<>About <span className="text-gradient">{site.name}</span></>}
      intro={
        <p>
          We help developers, startups and agencies cut cloud and AI costs with discounted credit accounts for AWS, Microsoft Azure, Google Cloud,
          OpenAI and MongoDB Atlas — from $1K to $100K in credits, with Claude coming soon.
        </p>
      }
      after={<CtaBand />}
    >
      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Our mission</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-white/65">
            <p>
              Cloud and AI bills are one of the biggest costs for anyone building software. Official credit programs exist, but they’re slow, selective
              and often out of reach. We make credits simple: choose a platform and amount, DM us on Telegram, and receive a ready-to-use account.
            </p>
            <p>
              Whether you’re prototyping an AI app, running a SaaS or managing infrastructure for clients, our goal is to give you more runway for less.
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-white">How it works</h2>
          <ol className="mt-4 space-y-3">
            {["Pick a platform and credit pack.", "Send your order on Telegram — it’s pre-filled for you.", "Confirm today’s price and pay — details are shared in the chat.", "Receive your login details and start building."].map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-white/70">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lime font-mono text-sm font-bold text-ink">{i + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white">What we stand for</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.t} className="glass rounded-3xl p-6">
              <v.icon className="size-6 text-lime" />
              <h3 className="font-display mt-4 text-lg font-semibold text-white">{v.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 mb-16 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-white">Independent seller</h2>
        <p className="mt-3 leading-relaxed text-white/60">
          {site.name} is independent and is not affiliated with, endorsed by or sponsored by Amazon Web Services, Microsoft, Google, OpenAI,
          MongoDB or Anthropic. All trademarks belong to their respective owners. Please read our <Link href="/terms" className="text-lime underline underline-offset-2">terms</Link> and{" "}
          <Link href="/refund-policy" className="text-lime underline underline-offset-2">refund policy</Link> before ordering.
        </p>
      </section>
    </PageShell>
  );
}
