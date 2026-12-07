import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you buy cloud and AI credit accounts from AI Credit Shop.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of Service"
      updated="2026-12-07"
      intro="These Terms of Service govern your use of this website and any purchase you make from AI Credit Shop (“we”, “us”). By placing an order you agree to these terms."
      sections={[
        { h: "Our service", p: ["We sell ready-to-use cloud and AI accounts preloaded with promotional credits (“credit accounts”). We are an independent reseller and are not affiliated with, endorsed by or sponsored by Amazon Web Services, Microsoft, Google, OpenAI or Anthropic. All trademarks belong to their respective owners."] },
        { h: "Orders and payment", p: ["Orders are placed through our website and confirmed with our team on Telegram. Payment is accepted in USDT on the TRC20, BEP20 or ERC20 networks only. An order is confirmed once the payment is received in full on the correct network. You are responsible for sending the exact amount on the network selected at checkout; payments sent on the wrong network may be unrecoverable."] },
        { h: "Delivery", p: ["Account details are delivered via Telegram (and by email if you provided one), normally within minutes of payment confirmation and in any case within the delivery window stated on the website. Stock levels shown on the website are indicative and an order may be refunded if an item becomes unavailable."] },
        { h: "Your responsibilities", p: ["After delivery you are responsible for securing the account, including changing the password and enabling multi-factor authentication. You must use the account and its credits in compliance with the applicable platform’s terms and all applicable laws. You may not use any account for illegal activity, spam, abuse or attacks on third parties."] },
        { h: "Replacements and refunds", p: ["Replacements and refunds are handled according to our Refund Policy, which forms part of these terms."] },
        { h: "Limitation of liability", p: ["Credit accounts are provided “as is”. To the maximum extent permitted by law, our total liability for any order is limited to the amount you paid for that order. We are not liable for indirect or consequential losses, or for actions taken by the platform provider."] },
        { h: "Changes", p: ["We may update these terms from time to time. The version published on this page at the time of your order applies to that order."] },
        { h: "Contact", p: ["Questions about these terms? Contact us on Telegram using the link at the bottom of every page."] },
      ]}
    />
  );
}
