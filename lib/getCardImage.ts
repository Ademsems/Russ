import fs from "fs";
import path from "path";
import { getHeroImage } from "@/lib/getHeroImage";

const EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png"];

export interface CardImage {
  src: string;
  /** "cover" for scene photos, "contain" for cut-outs on a white background. */
  fit: "cover" | "contain";
}

// Chosen by eye from public/images/{slug}/: the largest file that clearly shows that product.
// Matched by basename, any extension, so swapping a file's format never breaks the card.
const PREFERRED: Record<string, { name: string; fit: CardImage["fit"] }> = {
  hydrus: { name: "hydrus-04", fit: "cover" },
  subsonus: { name: "hero", fit: "cover" },
  "subsonus-tag": { name: "subsonus-tag-09", fit: "contain" },
  "gnss-compass": { name: "hero", fit: "cover" },
};

export function getCardImage(slug: string): CardImage | null {
  const preferred = PREFERRED[slug];
  const dir = path.join(process.cwd(), "public", "images", slug);
  if (preferred) {
    for (const ext of EXTENSIONS) {
      try {
        if (fs.existsSync(path.join(dir, `${preferred.name}${ext}`))) {
          return { src: `/images/${slug}/${preferred.name}${ext}`, fit: preferred.fit };
        }
      } catch {
        // ignore
      }
    }
  }
  const hero = getHeroImage(slug);
  return hero ? { src: hero, fit: "cover" } : null;
}
