import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund & Replacement Policy",
  description: "How replacements and refunds work for credit accounts bought from AI Credit Shop.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund & Replacement Policy"
      updated="2026-12-07"
      intro="We want every credit account to work exactly as described. If it doesn’t, here is how we make it right."
      sections={[
        { h: "7-day replacement guarantee", p: ["If a credit account does not work as described within 7 days of delivery — for example, you cannot sign in or the stated credit balance is not available — contact us on Telegram with your order details. After verifying the issue we will deliver a replacement account."] },
        { h: "Refunds", p: ["If we cannot provide a replacement, or an item is out of stock after you paid, we refund the amount you paid in USDT to a wallet address you provide, on the same network you paid with."] },
        { h: "What isn’t covered", p: ["Issues caused by misuse or by breaching the platform’s terms of service after delivery, changes you make to the account (such as removing billing details or credits), credits already consumed, and requests made more than 7 days after delivery."] },
        { h: "How to request", p: ["Message us on Telegram with your order reference, the email or Telegram username used for the order, and a short description or screenshot of the problem. We usually respond within a few hours."] },
      ]}
    />
  );
}
