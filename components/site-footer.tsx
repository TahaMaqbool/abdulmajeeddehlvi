import { getCopy } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = getCopy(locale);

  return (
    <footer className="site-footer">
      <p className="site-footer__provenance">{copy.footer.familyNote}</p>
      <p className="site-footer__copyright">{copy.footer.copyright}</p>
    </footer>
  );
}
