import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE, PageHeading } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

export default function About({ lang }: { lang: Lang }) {
  const t = copy[lang].about;

  return (
    <Shell lang={lang} page="about">
      <div className={PAGE}>
        <PageHeading title={t.title} intro={t.intro} />
        <Image
          src={photos.courtHuddle}
          alt={t.photoAlt}
          preload
          sizes="(min-width: 1216px) 72rem, 100vw"
          className="aspect-[16/9] rounded-photo object-cover md:aspect-[21/9]"
        />
      </div>

      <section className={`${PAGE} grid gap-x-14 gap-y-8 py-16 sm:py-20 lg:grid-cols-12`}>
        <h2 className="text-section lg:col-span-4">{t.problemTitle}</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {t.problems.map((item) => (
            <Point key={item.title} {...item} />
          ))}
        </dl>
      </section>

      <section className="bg-wash">
        <div className={`${PAGE} grid gap-x-14 gap-y-8 py-16 sm:py-20 lg:grid-cols-12`}>
          <h2 className="text-section lg:col-span-4">{t.goalsTitle}</h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {t.goals.map((item) => (
              <Point key={item.title} {...item} />
            ))}
          </dl>
        </div>
      </section>

      <section className={`${PAGE} py-16 sm:py-20`}>
        <h2 className="max-w-[24ch] text-section">{t.closing}</h2>
        <Link href={href(lang, "programs")} className={`${buttonPrimary} mt-7`}>
          {t.closingCta}
        </Link>
      </section>
    </Shell>
  );
}

function Point({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <dt className="font-display text-2xl font-extrabold">{title}</dt>
      <dd className="mt-1 max-w-[42ch] text-lg leading-relaxed text-ink-soft">{body}</dd>
    </div>
  );
}
