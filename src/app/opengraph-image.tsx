import { renderOg, ogSize } from "@/lib/og";

export const alt = "AI Credit Shop — Buy AWS, Azure, Google Cloud & OpenAI credits";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Cloud & AI credits",
    title: "Buy AWS, Azure, GCP & OpenAI credits",
    sub: "Ready-to-use credit accounts from $1K to $100K, delivered in minutes.",
  });
}
