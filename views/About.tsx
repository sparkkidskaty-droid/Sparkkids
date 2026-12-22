import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE, PageHeading, PANEL } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

export default function About({ lang }: { lang: Lang }) {
  const t = copy[lang].about;

  return (
    <Shell lang={lang} page="about">
      <PageHeading title={t.title} intro={t.intro} />
      <div className={`${PANEL} mt-2 overflow-clip sm:mt-4`}>
        <Image
          src={photos.courtHuddle}
          alt={t.photoAlt}
          preload
          sizes="100vw"
          className="aspect-[16/9] w-full object-cover md:aspect-[3/1]"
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

      <section className={`${PANEL} bg-wash`}>
        <div className={`${PAGE} grid gap-x-14 gap-y-8 py-16 sm:py-20 lg:grid-cols-12`}>
          <h2 className="text-section lg:col-span-4">{t.goalsTitle}</h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {t.goals.map((item) => (
              <Point key={item.title} {...item} />
            ))}
          </dl>
        </div>
      </section>

      <section className={`${PAGE} rise py-16 sm:py-20`}>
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
    <div className="rise">
      <dt className="font-display text-2xl font-extrabold">{title}</dt>
      <dd className="mt-1 max-w-[42ch] text-lg leading-relaxed text-ink-soft">{body}</dd>
    </div>
  );
}
