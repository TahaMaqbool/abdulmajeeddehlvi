import { HomePage } from "@/components/home-page";
import { defaultLocale } from "@/lib/i18n";

export default function DefaultPage() {
  return <HomePage locale={defaultLocale} />;
}
