import type { MetadataRoute } from "next";

import { mediaItems, selectedItems } from "@/lib/content";
import { languageAlternates, locales, localizePath } from "@/lib/i18n";
import { absoluteSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

const homeImages = [
  "/images/abdul-majeed-dehlvi-portrait.jpg",
  "/images/evidence/abdul-majeed-dehlvi-street.jpeg",
  "/images/artworks/8.jpg",
  ...selectedItems.map((item) => item.src),
].map(absoluteSiteUrl);

const workImages = mediaItems.map((item) => absoluteSiteUrl(item.src));

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/work"] as const;

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: absoluteSiteUrl(localizePath(locale, route)),
      images: route === "/" ? homeImages : workImages,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(route)).map(([language, path]) => [
            language,
            absoluteSiteUrl(path),
          ]),
        ),
      },
    })),
  );
}
