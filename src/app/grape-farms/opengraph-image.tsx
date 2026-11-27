// Link preview card for this guide. The design lives in src/lib/guide-og.tsx.
import { guideOgAlt, guideOgImage, ogSize } from "@/lib/guide-og";

export const alt = guideOgAlt("/grape-farms");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return guideOgImage("/grape-farms");
}
