export const siteUrl = "https://abdulmajeeddehlvi.netlify.app";
export const biographySourceUrl = "https://tareekhepakistan.com/detail/2210";

export function absoluteSiteUrl(pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return `${siteUrl}${normalizedPath}`;
}
