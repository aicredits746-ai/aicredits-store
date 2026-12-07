import { renderOg, ogSize } from "@/lib/og";
import { getCatalog } from "@/lib/catalog";
import { getPlatformSeo } from "@/lib/seo";

export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const { providers } = await getCatalog();
  return providers.map((p) => ({ platform: p.id }));
}

export default async function Image({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const { providers } = await getCatalog();
  const p = providers.find((x) => x.id === platform);
  const seo = getPlatformSeo(platform, p?.name ?? platform, p?.short ?? platform.toUpperCase());
  return renderOg({
    eyebrow: p?.comingSoon ? "Coming soon" : `${p?.name ?? platform} credits`,
    title: seo.h1,
    sub: p?.description ?? seo.description,
    accent: p?.color,
  });
}
