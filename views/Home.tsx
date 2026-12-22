import Image from "next/image";
import Link from "next/link";
import CampMorning from "@/components/CampMorning";
import NextCamp from "@/components/NextCamp";
import Shell from "@/components/Shell";
import { buttonOutline, buttonPrimary, Marker, PAGE, textLink } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang].home;

  return (
    <Shell lang={lang} page="home">
      <section className="overflow-x-clip">
        <div
          className={`${PAGE} grid items-center gap-x-12 gap-y-10 pt-12 lg:grid-cols-12 lg:pt-0`}
        >
          <div className="lg:col-span-6 lg:py-20">
            <h1 className="text-hero">
              {t.titleBefore}
              <span className="whitespace-nowrap">
                <Marker>{t.titleMarked}</Marker>
                {t.titleAfter}
              </span>
            </h1>
            <p className="mt-9 max-w-[52ch] text-lede text-ink-soft">{t.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "contact")} className={buttonPrimary}>
                {t.signup}
              </Link>
              <Link href={href(lang, "getInvolved")} className={buttonOutline}>
                {t.support}
              </Link>
            </div>
          </div>
          {/* Runs off the right edge of the screen on wide layouts. */}
          <div className="relative -mx-5 aspect-[16/10] sm:-mx-8 lg:col-span-6 lg:mx-0 lg:aspect-auto lg:h-full lg:min-h-[36rem]">
            <div className="absolute inset-0 lg:right-[calc((min(100vw,76rem)-100vw)/2-2rem)]">
              <Image
                src={photos.courtLines}
                alt={t.heroAlt}
                fill
                preload
                sizes="(min-width: 1024px) max(66rem, 55vw), 100vw"
                className="object-cover object-[45%_50%]"
              />
            </div>
          </div>
        </div>
      </section>

      <NextCamp lang={lang} />

      <section className="bg-court py-16 text-white sm:py-24">
        <div className={PAGE}>
          <h2 className="text-section">{t.morningTitle}</h2>
          <p className="mt-3 max-w-[60ch] text-lede text-on-court">{t.morningIntro}</p>
          <div className="mt-9">
            <CampMorning t={copy[lang].morning} />
          </div>
          <Link
            href={href(lang, "programs")}
            className="mt-7 inline-block py-1 text-lg font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
          >
            {t.seePrograms}
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={`${PAGE} grid items-center gap-x-14 gap-y-10 lg:grid-cols-12`}>
          <div className="lg:col-span-7">
            <h2 className="text-section">{t.whyTitle}</h2>
            {t.why.map((p) => (
              <p key={p} className="mt-5 max-w-[62ch] text-lede text-ink-soft">
                {p}
              </p>
            ))}
            <Link href={href(lang, "about")} className={`${textLink} mt-6 inline-block text-lg`}>
              {t.whyLink}
            </Link>
          </div>
          <Image
            src={photos.characterMap}
            alt={t.classAlt}
            sizes="(min-width: 1024px) 30rem, 100vw"
            className="rounded-photo lg:col-span-5"
          />
        </div>
      </section>

      <section className="bg-wash py-16 sm:py-24">
        <div className={`${PAGE} grid items-center gap-x-14 gap-y-10 lg:grid-cols-12`}>
          <figure className="lg:order-none lg:col-span-7">
            <Image
              src={photos.courtDrill}
              alt={t.courtAlt}
              sizes="(min-width: 1024px) 42rem, 100vw"
              className="rounded-photo"
            />
            <figcaption className="mt-3">
              <Link href={href(lang, "gallery")} className={textLink}>
                {t.photosLink}
              </Link>
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <h2 className="text-section">{t.helpTitle}</h2>
            <p className="mt-4 max-w-[52ch] text-lede text-ink-soft">{t.helpBody}</p>
            <Link href={href(lang, "getInvolved")} className={`${buttonPrimary} mt-7`}>
              {t.helpCta}
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
