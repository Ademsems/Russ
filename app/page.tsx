import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getCardImage } from "@/lib/getCardImage";
import { fetchContent, getContent, toFallbackMap } from "@/lib/content";
import {
  SHEET_CSV_HOME,
  SHEET_CSV_HYDRUS,
  SHEET_CSV_SUBSONUS,
  SHEET_CSV_SUBSONUS_TAG,
  SHEET_CSV_GNSS_COMPASS,
} from "@/lib/config";
import homeContent from "@/content/home.json";
import hydrusJson from "@/content/hydrus.json";
import subsonusJson from "@/content/subsonus.json";
import subsonusTagJson from "@/content/subsonus-tag.json";
import gnssCompassJson from "@/content/gnss-compass.json";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// statPrefix: the key prefix differs per content file (underscore for subsonus_tag / gnss_compass).
const SLUGS = [
  { slug: "hydrus", name: "Hydrus", href: "/products/hydrus", statPrefix: "hydrus" },
  { slug: "subsonus", name: "Subsonus", href: "/products/subsonus", statPrefix: "subsonus" },
  { slug: "subsonus-tag", name: "Subsonus Tag", href: "/products/subsonus-tag", statPrefix: "subsonus_tag" },
  { slug: "gnss-compass", name: "GNSS Compass", href: "/products/gnss-compass", statPrefix: "gnss_compass" },
] as const;

export default async function HomePage() {
  const [homeSheet, hydrusSheet, subsonusSheet, tagSheet, gnssSheet] = await Promise.all([
    fetchContent(SHEET_CSV_HOME),
    fetchContent(SHEET_CSV_HYDRUS),
    fetchContent(SHEET_CSV_SUBSONUS),
    fetchContent(SHEET_CSV_SUBSONUS_TAG),
    fetchContent(SHEET_CSV_GNSS_COMPASS),
  ]);

  const content = getContent(homeSheet, toFallbackMap(homeContent));
  const hydrusContent = getContent(hydrusSheet, toFallbackMap(hydrusJson));
  const productContent = {
    hydrus: hydrusContent,
    subsonus: getContent(subsonusSheet, toFallbackMap(subsonusJson)),
    "subsonus-tag": getContent(tagSheet, toFallbackMap(subsonusTagJson)),
    "gnss-compass": getContent(gnssSheet, toFallbackMap(gnssCompassJson)),
  };

  const products = SLUGS.map((p) => ({
    ...p,
    image: getCardImage(p.slug),
    stats: [1, 2].flatMap((n) => {
      const map = productContent[p.slug];
      const value = map[`${p.statPrefix}.hero.stat${n}_value`];
      const label = map[`${p.statPrefix}.hero.stat${n}_label`];
      return value && label ? [{ value, label }] : [];
    }),
  }));

  return <HomeClient products={products} content={content} hydrusContent={hydrusContent} />;
}
