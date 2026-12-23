import { docsShareImage } from "@/lib/docs-share-image";
import { shareImageResponse } from "@/lib/share-image";

// /share-image/de/databases.png: the preview image of a page (lib/seo.ts).
export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; page: string }> }) {
  const { lang, page } = await params;
  const slug = /^([a-z0-9-]+)\.png$/.exec(page)?.[1];
  const image = slug && (lang === "de" || lang === "en") ? docsShareImage(lang, slug) : null;
  return image ? shareImageResponse(await image) : new Response("Not found", { status: 404 });
}
