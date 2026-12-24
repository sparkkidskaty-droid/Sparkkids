import Image from "next/image";
import CampMorning from "@/components/CampMorning";
import NextCamp from "@/components/NextCamp";
import Shell from "@/components/Shell";
import { PAGE, PageHeading, PANEL } from "@/components/ui";
import { copy, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

export default function Programs({ lang }: { lang: Lang }) {
  const t = copy[lang].programs;

  return (
    <Shell lang={lang} page="programs">
      <PageHeading title={t.title} intro={t.intro} />

      <NextCamp lang={lang} />

      <div className={`${PAGE} space-y-14 py-16 sm:space-y-20 sm:py-20`}>
        <Facts title={t.winterTitle} facts={t.winterFacts} />
        <Facts title={t.factsTitle} facts={t.facts} />
      </div>

      <section className={`${PANEL} overflow-x-clip bg-court py-16 text-white sm:py-20`}>
        <div className={PAGE}>
          <h2 className="text-section">{t.dayTitle}</h2>
          <div className="rise mt-8">
            <CampMorning t={copy[lang].morning} />
          </div>
        </div>
      </section>

      <section
        className={`${PAGE} grid items-center gap-x-14 gap-y-10 py-16 sm:py-20 lg:grid-cols-12`}
      >
        <div className="lg:col-span-6">
          <h2 className="text-section">{t.classesTitle}</h2>
          <ul className="mt-6 space-y-5">
            {t.classes.map((c) => (
              <li key={c.title}>
                <h3 className="text-3xl">{c.title}</h3>
                <p lang={lang === "en" ? "zh-Hans" : "en"} className="text-lg text-ink-soft">
                  {c.other}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src={photos.readingTable}
          alt={t.classesAlt}
          sizes="(min-width: 1024px) 36rem, 100vw"
          className="rise rounded-photo lg:col-span-6"
        />
      </section>

      <section className={`${PANEL} mb-2 bg-wash sm:mb-4`}>
        <div className={`${PAGE} grid gap-x-14 gap-y-8 py-16 sm:py-20 lg:grid-cols-12`}>
          <h2 className="text-section lg:col-span-4">{t.faqTitle}</h2>
          <dl className="space-y-7 lg:col-span-8">
            {t.faq.map((item) => (
              <div key={item.q} className="rise">
                <dt className="font-display text-2xl font-extrabold">{item.q}</dt>
                <dd className="mt-1 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Shell>
  );
}

function Facts({ title, facts }: { title: string; facts: { label: string; value: string }[] }) {
  return (
    <section className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
      <h2 className="text-section lg:col-span-4">{title}</h2>
      <dl className="text-lg lg:col-span-8">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="rise grid gap-x-6 border-b border-line py-4 last:border-b-0 sm:grid-cols-[8rem_1fr]"
          >
            <dt className="text-ink-soft">{fact.label}</dt>
            <dd className="font-bold whitespace-pre-line">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
