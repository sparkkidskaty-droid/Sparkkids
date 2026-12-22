import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo-white.png";
import { copy, href, type Lang, type PageKey } from "@/lib/i18n";
import { PAGE } from "./ui";

const NAV = ["programs", "about", "team", "gallery", "getInvolved", "contact"] as const;

/** Header, main and footer. `page` marks the current nav link and pairs the language switch. */
export default function Shell({
  lang,
  page,
  children,
}: {
  lang: Lang;
  page: PageKey;
  children: ReactNode;
}) {
  const t = copy[lang];
  const other: Lang = lang === "en" ? "zh" : "en";

  const links = NAV.map((key) => (
    <Link
      key={key}
      href={href(lang, key)}
      aria-current={key === page ? "page" : undefined}
      className="py-2 font-bold text-on-court decoration-spark decoration-[3px] underline-offset-8 hover:text-white hover:underline aria-[current]:text-white aria-[current]:underline"
    >
      {t.nav[key]}
    </Link>
  ));

  const languageLink = (
    <Link
      href={href(other, page)}
      hrefLang={other === "zh" ? "zh-Hans" : "en"}
      lang={other === "zh" ? "zh-Hans" : "en"}
      className="px-2 py-2 font-bold text-white underline-offset-8 hover:underline"
    >
      {t.nav.switchLang}
    </Link>
  );

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-50 -translate-y-24 rounded-control bg-white px-4 py-3 font-bold focus:translate-y-0"
      >
        {t.nav.skip}
      </a>

      <header className="sticky top-0 z-40 bg-ink">
        <div className={`${PAGE} flex min-h-16 items-center gap-x-8`}>
          <Link href={href(lang, "home")} className="flex-none">
            <Image src={logo} alt="Spark Kids" loading="eager" className="h-9 w-auto" sizes="90px" />
          </Link>

          <nav aria-label={t.nav.label} className="hidden gap-7 lg:flex">
            {links}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            {languageLink}
            <Link
              href={href(lang, "contact")}
              className="hidden min-h-11 items-center rounded-control bg-spark px-5 font-bold text-ink transition-colors hover:bg-spark-bright min-[400px]:inline-flex"
            >
              {t.nav.signup}
            </Link>

            <details className="group lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-control px-2 font-bold text-white">
                {t.nav.menu}
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden
                  className="size-5 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m4 7 6 6 6-6" />
                </svg>
              </summary>
              <nav
                aria-label={t.nav.label}
                className={`${PAGE} absolute inset-x-0 top-full grid grid-cols-2 gap-x-6 gap-y-1 border-t border-white/20 bg-ink pb-6 pt-4 text-xl shadow-[0_16px_24px_-12px_rgb(20_33_61/0.5)]`}
              >
                {links}
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="bg-ink text-on-court">
        <div className={`${PAGE} grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-end`}>
          <div>
            <p className="font-display text-section font-extrabold text-white">
              {t.footer.line}
            </p>
            <p className="mt-3 max-w-[46ch]">{t.footer.about}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-12 gap-y-1 sm:grid-cols-3">
            {NAV.map((key) => (
              <li key={key}>
                <Link
                  href={href(lang, key)}
                  className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
          <p className="border-t border-white/20 pt-5 text-sm md:col-span-2">
            &copy; {new Date().getFullYear()} {t.footer.legal}
          </p>
        </div>
      </footer>
    </>
  );
}
