import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/lib/content";
import { faqLd } from "@/lib/schema";
import { PageShell } from "@/components/PageShell";
import { CtaBand } from "@/components/Footer";
import { TelegramLink } from "@/components/LeadForms";

export const metadata: Metadata = {
  title: "FAQ — Buying Cloud & AI Credits",
  description: "Answers about ordering, USDT payment (TRC20, BEP20, ERC20), delivery, our replacement guarantee and AWS, Azure, Google Cloud, OpenAI & MongoDB credits.",
  alternates: { canonical: "/faq" },
  openGraph: { images: ["/opengraph-image"], title: "FAQ — AI Credit Shop", url: "/faq" },
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <PageShell
      crumbs={[{ name: "FAQ", path: "/faq" }]}
      title={<>Frequently asked <span className="text-gradient">questions</span></>}
      intro={<p>Everything about ordering, paying with USDT, delivery and our guarantee. Can’t find your answer? <TelegramLink label="faq" className="text-lime underline underline-offset-2">Message us on Telegram</TelegramLink>.</p>}
      jsonLd={[faqLd(faqGroups.flatMap((g) => g.items))]}
      after={<CtaBand />}
    >
      <nav aria-label="FAQ topics" className="mt-10 flex flex-wrap gap-2">
        {faqGroups.map((g) => (
          <a key={g.title} href={`#${slug(g.title)}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 hover:border-lime/40 hover:text-white">
            {g.title}
          </a>
        ))}
      </nav>
      <div className="mx-auto mt-8 mb-16 max-w-3xl">
        {faqGroups.map((g) => (
          <section key={g.title} id={slug(g.title)} className="scroll-mt-28 pt-10">
            <h2 className="font-display text-2xl font-bold text-white">{g.title}</h2>
            <div className="mt-5 space-y-3">
              {g.items.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/[0.015] open:border-lime/30 open:bg-white/[0.04]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-white sm:px-6 [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/10 text-white/60 transition group-open:rotate-45 group-open:text-lime">+</span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-white/65 sm:px-6">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-12 text-sm text-white/60">
          See also: <Link href="/refund-policy" className="text-lime underline underline-offset-2">Refund policy</Link> ·{" "}
          <Link href="/guides/pay-with-usdt-trc20-bep20-erc20" className="text-lime underline underline-offset-2">How to pay with USDT</Link> ·{" "}
          <Link href="/compare" className="text-lime underline underline-offset-2">Compare platforms</Link>
        </p>
      </div>
    </PageShell>
  );
}
