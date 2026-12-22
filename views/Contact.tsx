import Image from "next/image";
import wechatQr from "@/assets/wechat-qr.png";
import ContactForm from "@/components/ContactForm";
import Shell from "@/components/Shell";
import { PAGE, PageHeading } from "@/components/ui";
import { copy, type Lang } from "@/lib/i18n";

export default function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;

  return (
    <Shell lang={lang} page="contact">
      <PageHeading title={t.title} intro={t.intro} />
      <div className={`${PAGE} pt-12 sm:pt-16`}>
        <div className="grid gap-x-16 gap-y-14 pb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm lang={lang} t={copy[lang].form} />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-3xl">{t.wechatTitle}</h2>
            <p className="mt-1 text-lg text-ink-soft">{t.wechatBody}</p>
            {/* Unoptimized keeps the code's edges sharp enough to scan. */}
            <Image src={wechatQr} alt={t.wechatAlt} unoptimized className="mt-4 w-56 rounded-photo" />
          </aside>
        </div>
      </div>
    </Shell>
  );
}
