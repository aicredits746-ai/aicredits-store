import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal data AI Credit Shop collects, why, and how we protect it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      updated="2026-12-07"
      intro="We collect as little personal data as possible. This policy explains what we collect, why, and the choices you have."
      sections={[
        { h: "Data we collect", p: ["Information you give us: your email address, name, Telegram username and any message you send through our forms, checkout or waitlist. Order information: the product, amount, payment network and transaction hash. Usage data: if analytics is enabled, anonymous information about how pages are used (pages viewed, device type, approximate location)."] },
        { h: "How we use it", p: ["To process and deliver orders, provide support and replacements, send quotes you request, notify you about restocks or launches you signed up for, prevent fraud, and improve the website."] },
        { h: "Sharing", p: ["We do not sell your personal data. We share data only with service providers that help us run the website (hosting, database and analytics providers), and where required by law."] },
        { h: "Retention", p: ["Order records are kept for as long as needed for support, accounting and legal obligations. You can ask us to delete waitlist, alert and quote-request data at any time."] },
        { h: "Security", p: ["Data is stored with access restricted to authorised staff. Delivered account details are only visible to administrators."] },
        { h: "Your rights", p: ["Depending on where you live, you may have the right to access, correct or delete your personal data, or object to its use. Contact us on Telegram to make a request."] },
        { h: "Cookies", p: ["We use only the cookies needed for the site to work (for example, admin sign-in) and, if enabled, analytics cookies."] },
      ]}
    />
  );
}
