import Image from "next/image";
import Link from "next/link";
import CampMorning from "@/components/CampMorning";
import NextCamp from "@/components/NextCamp";
import Shell from "@/components/Shell";
import { Ball, buttonPrimary, PAGE, textLink } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

const lightLink =
  "py-1 text-lg font-bold text-white underline decoration-2 underline-offset-4 hover:decoration-4";

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang].home;

  return (
    <Shell lang={lang} page="home">
      <section className="overflow-x-clip bg-green text-white">
        <div className={`${PAGE} relative z-10 pt-8 sm:pt-10`}>
          <h1 className="text-hero">
            {t.titleBefore}
            <span className="whitespace-nowrap">
              {t.titleLast}
              <span className="ball-stop">
                {t.titleStop}
                <span className="ball-x">
                  <span className="ball-y">
                    <span className="ball-squash">
                      <Ball />
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </h1>
        </div>
        {/* The court: a photo of ours above the line, the pitch and buttons below it. */}
        <div className={`${PAGE} mt-7 sm:mt-9`}>
          <div className="court-shake border-4 border-b-0 border-white bg-court">
            <Image
              src={photos.courtLines}
              alt={t.heroAlt}
              preload
              sizes="(min-width: 1216px) 72rem, 100vw"
              className="aspect-[16/10] w-full border-b-4 border-white object-cover object-[50%_62%] sm:aspect-[3/1]"
            />
            <div className="grid items-center gap-x-12 gap-y-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_auto]">
              <p className="max-w-[60ch] text-lede">{t.intro}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={href(lang, "contact")} className={buttonPrimary}>
                  {t.signup}
                </Link>
                <Link href={href(lang, "getInvolved")} className={lightLink}>
                  {t.support}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextCamp lang={lang} />

      <section className="py-16 sm:py-24">
        <div className={`${PAGE} grid gap-x-14 gap-y-6 lg:grid-cols-12`}>
          <h2 className="text-title lg:col-span-5">{t.whyTitle}</h2>
          <div className="lg:col-span-7">
            {t.why.map((p) => (
              <p key={p} className="mb-5 max-w-[62ch] text-lede text-ink-soft">
                {p}
              </p>
            ))}
            <Link href={href(lang, "about")} className={`${textLink} inline-block text-lg`}>
              {t.whyLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="overflow-x-clip bg-court py-16 text-white sm:py-24">
        <div className={PAGE}>
          <h2 className="text-title">{t.morningTitle}</h2>
          <p className="mt-4 max-w-[60ch] text-lede text-on-court">{t.morningIntro}</p>
          <div className="mt-9">
            <CampMorning t={copy[lang].morning} />
          </div>
          <Link href={href(lang, "programs")} className={`${lightLink} mt-7 inline-block`}>
            {t.seePrograms}
          </Link>
        </div>
      </section>

      {/* Two camp photos edge to edge, one from each half of the morning. */}
      <div className="grid sm:grid-cols-[3fr_2fr]">
        <Image
          src={photos.courtDrill}
          alt={t.courtAlt}
          sizes="(min-width: 640px) 60vw, 100vw"
          className="h-full object-cover"
        />
        <Image
          src={photos.characterMap}
          alt={t.classAlt}
          sizes="(min-width: 640px) 60vw, 100vw"
          className="h-full object-cover"
        />
      </div>

      <section className="py-16 sm:py-24">
        <div className={`${PAGE} grid gap-x-14 gap-y-6 lg:grid-cols-12`}>
          <h2 className="text-title lg:col-span-7">{t.helpTitle}</h2>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-lede text-ink-soft">{t.helpBody}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={href(lang, "getInvolved")} className={buttonPrimary}>
                {t.helpCta}
              </Link>
              <Link href={href(lang, "gallery")} className={`${textLink} text-lg`}>
                {t.photosLink}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
