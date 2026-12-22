import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";

export default function NotFound({ lang }: { lang: Lang }) {
  const t = copy[lang].notFound;
  return (
    <Shell lang={lang} page="home">
      <div className={`${PAGE} py-24`}>
        <h1 className="text-title">{t.title}</h1>
        <p className="mt-4 text-lede text-ink-soft">{t.body}</p>
        <Link href={href(lang, "home")} className={`${buttonPrimary} mt-8`}>
          {t.cta}
        </Link>
      </div>
    </Shell>
  );
}
