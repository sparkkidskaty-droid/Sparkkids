import Image from "next/image";
import Shell from "@/components/Shell";
import { PAGE, PageHeading } from "@/components/ui";
import { copy, type Lang } from "@/lib/i18n";
import { photos } from "@/lib/photos";

const COURT = ["firstSwing", "courtLines", "courtDrill", "courtHuddle", "courtGroup"] as const;
const CLASSROOM = [
  "classDiscussion",
  "readingCheck",
  "laptopsClose",
  "writingHelp",
  "characterMap",
  "campPhoto",
  "readingTable",
  "laptopsWide",
  "tableGroup",
] as const;

export default function Gallery({ lang }: { lang: Lang }) {
  const t = copy[lang].gallery;

  // The first photo of each set leads at full width; the rest keep their own shape.
  const set = (title: string, keys: readonly (keyof typeof photos)[], first: boolean) => (
    <section className="pb-16 sm:pb-20">
      <h2 className="mb-6 text-section">{title}</h2>
      <Image
        src={photos[keys[0]]}
        alt={t.alts[keys[0]]}
        preload={first}
        sizes="(min-width: 1216px) 72rem, 100vw"
        className="rise mb-4 w-full rounded-photo"
      />
      <div className="gap-4 sm:columns-2">
        {keys.slice(1).map((key) => (
          <Image
            key={key}
            src={photos[key]}
            alt={t.alts[key]}
            sizes="(min-width: 1216px) 36rem, (min-width: 640px) 50vw, 100vw"
            className="rise mb-4 break-inside-avoid rounded-photo"
          />
        ))}
      </div>
    </section>
  );

  return (
    <Shell lang={lang} page="gallery">
      <PageHeading title={t.title} intro={t.intro} />
      <div className={`${PAGE} pt-12 sm:pt-16`}>
        {set(t.court, COURT, true)}
        {set(t.classroom, CLASSROOM, false)}
      </div>
    </Shell>
  );
}
