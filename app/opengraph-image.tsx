import { docsShareImage } from "@/lib/docs-share-image";
import { SHARE_IMAGE_SIZE } from "@/lib/share-image";

// The image of everything without its own (an unknown address); pages name
// theirs in their metadata (lib/seo.ts).
export const alt = "Flowplan documentation";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new Response(new Uint8Array((await docsShareImage("en", "index"))!), { headers: { "Content-Type": contentType } });
}
