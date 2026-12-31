export const siteUrl = "https://abdulmajeeddehlvi.netlify.app";

export function absoluteSiteUrl(pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return `${siteUrl}${normalizedPath}`;
}
