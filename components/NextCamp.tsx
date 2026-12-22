import Link from "next/link";
import { copy, href, type Lang } from "@/lib/i18n";
import { PAGE, Star } from "./ui";

/** One-line notice about the next camp. Its text is `nextCamp` in lib/copy. */
export default function NextCamp({ lang }: { lang: Lang }) {
  const t = copy[lang].nextCamp;
  return (
    <section className="bg-spark text-ink">
      <div className={`${PAGE} flex flex-wrap items-center gap-x-4 gap-y-3 py-5 text-lg`}>
        <Star className="hidden size-6 flex-none text-white sm:block" />
        <p className="max-w-[70ch]">
          <strong>{t.title}</strong> {t.body}
        </p>
        <Link
          href={href(lang, "contact")}
          className="py-1 font-bold underline decoration-2 underline-offset-4 hover:decoration-4 sm:ml-auto"
        >
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
