import { copy, type Lang } from "@/lib/i18n";
import { CAMP_SIGNUP_URL } from "@/lib/signup";

/** Camp sign-up lives in a Google form, so every sign-up button opens it in a new tab. */
export default function SignupLink({
  lang,
  className,
  children,
}: {
  lang: Lang;
  className: string;
  children: string;
}) {
  return (
    <a href={CAMP_SIGNUP_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {copy[lang].nav.newTab}</span>
    </a>
  );
}
