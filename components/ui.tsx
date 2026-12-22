export const PAGE = "mx-auto w-full max-w-page px-5 sm:px-8";

/** A soft, rounded section with a little of the page showing around it. */
export const PANEL = "mx-2 rounded-panel sm:mx-4";

export const buttonPrimary =
  "inline-flex min-h-12 items-center justify-center rounded-control bg-spark px-6 text-center font-display text-xl font-extrabold text-ink transition-[background-color,scale] duration-150 ease-out hover:bg-spark-bright active:scale-[0.97]";

export const textLink =
  "font-bold text-link underline decoration-2 underline-offset-4 hover:decoration-4";

export function Ball({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <circle cx="12" cy="12" r="12" className="fill-ball" />
      <path
        d="M4.2 3.2c4.4 5 4.4 12.6 0 17.6M19.8 3.2c-4.4 5-4.4 12.6 0 17.6"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** Page title on the green court surround, right under the header. */
export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="overflow-clip rounded-b-panel bg-green text-white">
      <div className={`${PAGE} title-in relative pb-24 pt-10 sm:pt-16 lg:pb-20`}>
        <h1 className="max-w-5xl text-title">{title}</h1>
        <p className="mt-5 max-w-[62ch] text-lede text-on-court">{intro}</p>
        <div className="ball-drop absolute bottom-0 right-6 size-14 sm:right-10 lg:size-28">
          <span>
            <Ball />
          </span>
        </div>
      </div>
    </div>
  );
}
