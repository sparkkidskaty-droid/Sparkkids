import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/Shell";
import { buttonPrimary, PAGE, PageHeading, PANEL } from "@/components/ui";
import { copy, href, type Lang } from "@/lib/i18n";
import { photos, portraits } from "@/lib/photos";

// Display order. Add a bio under team.bios in lib/copy (both languages).
const FOUNDERS = ["Benson", "William", "Alex", "Matthew", "Daniel"];
const ART_TEACHERS = ["Lincy & Lydia"];
const ASSISTANTS = ["Ryan"];

export default function Team({ lang }: { lang: Lang }) {
  const t = copy[lang].team;

  return (
    <Shell lang={lang} page="team">
      <PageHeading title={t.title} intro={t.intro} />
      <div className={`${PAGE} pt-12 sm:pt-16`}>
        <div className="grid gap-x-14 gap-y-10 pb-16 sm:pb-24 lg:grid-cols-12">
          <ul className="lg:col-span-6">
            {[...FOUNDERS, ...ART_TEACHERS, ...ASSISTANTS].map((name) => {
              const faces = portraits[name] ?? [];
              const bio = t.bios[name];
              return (
                <li key={name} className="rise border-b border-line py-5 last:border-b-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-section">{name}</h2>
                    <p className="text-ink-soft">
                      {ART_TEACHERS.includes(name)
                        ? t.artRole
                        : ASSISTANTS.includes(name)
                          ? t.assistantRole
                          : t.role}
                    </p>
                  </div>
                  {faces.length || bio ? (
                    <div className="mt-2 flow-root sm:flex sm:items-start sm:gap-5">
                      {faces.length ? (
                        <div
                          className={`mt-1.5 flex shrink-0 gap-3 ${
                            faces.length > 1
                              ? "mb-3 sm:mb-0 sm:flex-col"
                              : "float-left mr-4 mb-1 sm:mr-0 sm:mb-0"
                          }`}
                        >
                          {faces.map((face, i) => (
                            <Image
                              key={face.src}
                              src={face}
                              alt={name.split(" & ")[i]}
                              sizes="7rem"
                              className="size-24 rounded-photo object-cover sm:size-28"
                            />
                          ))}
                        </div>
                      ) : null}
                      {bio ? <p className="max-w-[50ch] text-lg text-ink-soft">{bio}</p> : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <Image
            src={photos.courtDrill}
            alt={t.photoAlt}
            sizes="(min-width: 1024px) 60rem, 100vw"
            className="rise aspect-[4/3] rounded-photo object-cover lg:sticky lg:top-24 lg:col-span-6 lg:self-start"
          />
        </div>
      </div>

      <section className={`${PANEL} mb-2 bg-wash sm:mb-4`}>
        <div className={`${PAGE} py-16 sm:py-20`}>
          <h2 className="text-section">{t.joinTitle}</h2>
          <p className="mt-4 max-w-[60ch] text-lede text-ink-soft">{t.joinBody}</p>
          <Link
            href={`${href(lang, "contact")}?topic=volunteer`}
            className={`${buttonPrimary} mt-7`}
          >
            {t.joinCta}
          </Link>
        </div>
      </section>
    </Shell>
  );
}
