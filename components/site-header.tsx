import Link from "next/link";

import { PrimaryNavigation } from "@/components/primary-navigation";
import { getCopy } from "@/lib/content";
import {
  getOppositeLocale,
  localeConfig,
  localizePath,
  type Locale,
} from "@/lib/i18n";

type SiteHeaderProps = {
  activePage: "home" | "work";
  locale: Locale;
};

export function SiteHeader({ activePage, locale }: SiteHeaderProps) {
  const copy = getCopy(locale);
  const alternateLocale = getOppositeLocale(locale);
  const activePath = activePage === "work" ? "/work" : "/";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" href={localizePath(locale, "/")}>
          <span className="site-brand__name">{copy.shortName}</span>
          <span className="site-brand__role">{copy.role}</span>
        </Link>

        <PrimaryNavigation
          activePage={activePage}
          labels={copy.navigation}
          locale={locale}
        />

        <Link
          className="language-switch"
          href={localizePath(alternateLocale, activePath)}
          hrefLang={localeConfig[alternateLocale].htmlLang}
          lang={localeConfig[alternateLocale].htmlLang}
        >
          <span aria-hidden="true">{localeConfig[alternateLocale].label}</span>
          <span className="sr-only">{copy.navigation.switchLanguage}</span>
        </Link>
      </div>
    </header>
  );
}
