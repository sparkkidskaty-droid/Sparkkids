import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE, PageHeading } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";

export default function NotFound({ lang }: { lang: Lang }) {
  const t = copy[lang].notFound;
  return (
    <Shell lang={lang} page="home">
      <PageHeading title={t.title} intro={t.body} />
      <div className={`${PAGE} py-12`}>
        <Link href={href(lang, "home")} className={buttonPrimary}>
          {t.cta}
        </Link>
      </div>
    </Shell>
  );
}
