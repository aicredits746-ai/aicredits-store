import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  const links = [
    { href: "/credits/aws", label: "AWS credits" },
    { href: "/credits/azure", label: "Azure credits" },
    { href: "/credits/gcp", label: "Google Cloud credits" },
    { href: "/credits/openai", label: "OpenAI credits" },
    { href: "/guides", label: "Guides" },
  ];
  return (
    <>
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-hidden pt-28 pb-20">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="relative mx-auto max-w-xl px-5 text-center">
          <div className="font-display text-gradient text-8xl font-bold">404</div>
          <h1 className="font-display mt-4 text-3xl font-bold text-white">This page doesn’t exist</h1>
          <p className="mt-3 text-white/55">It may have moved. Try one of these instead:</p>
          <ul className="mt-8 grid gap-2 text-left">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group glass flex items-center justify-between rounded-2xl px-5 py-3.5 text-white/80 hover:text-white">
                  {l.label} <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
