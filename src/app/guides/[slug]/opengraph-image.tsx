import { renderOg, ogSize } from "@/lib/og";
import { getGuide, guides } from "@/lib/guides";

export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  return renderOg({ eyebrow: "Guide", title: g?.title ?? "Guide", sub: g?.description ?? "" });
}
