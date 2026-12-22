import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE, PageHeading } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

export default function GetInvolved({ lang }: { lang: Lang }) {
  const t = copy[lang].getInvolved;

  return (
    <Shell lang={lang} page="getInvolved">
      <PageHeading title={t.title} intro={t.intro} />
      <div className={`${PAGE} pt-12 sm:pt-16`}>
        <ul className="border-t-2 border-ink">
          {t.ways.map((way) => (
            <li
              key={way.topic}
              className="grid items-center gap-x-10 gap-y-5 border-b border-line py-8 md:grid-cols-[1fr_auto]"
            >
              <div>
                <h2 className="text-section">{way.title}</h2>
                <p className="mt-2 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
                  {way.body}
                </p>
              </div>
              <Link
                href={`${href(lang, "contact")}?topic=${way.topic}`}
                className={`${buttonPrimary} md:min-w-56`}
              >
                {way.cta}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[62ch] text-lg text-ink-soft">{t.note}</p>
        <Image
          src={photos.courtLines}
          alt={t.photoAlt}
          sizes="(min-width: 1216px) 72rem, 100vw"
          className="my-16 aspect-[16/9] rounded-photo object-cover md:aspect-[21/9]"
        />
      </div>
    </Shell>
  );
}
