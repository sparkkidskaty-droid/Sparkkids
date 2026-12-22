import type { ReactNode } from "react";

export const PAGE = "mx-auto w-full max-w-page px-5 sm:px-8";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 text-center text-lg font-bold transition-colors";

export const buttonPrimary = `${button} bg-spark text-ink hover:bg-spark-bright`;
export const buttonOutline = `${button} border-2 border-ink/80 text-ink hover:bg-ink hover:text-white`;

export const textLink =
  "font-bold text-link underline decoration-2 underline-offset-4 hover:decoration-4";

/** The four-pointed star from the Spark Kids icon. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 0c.8 7.3 4 11.2 12 12-8 .8-11.2 4.7-12 12-.8-7.3-4-11.2-12-12 8-.8 11.2-4.7 12-12Z" />
    </svg>
  );
}

export function Marker({ children }: { children: ReactNode }) {
  return (
    <span className="marker">
      {children}
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        aria-hidden
        fill="none"
        className="text-spark"
      >
        <path
          d="M4 11C70 5 190 3 396 7M60 17c90-5 190-6 280-4"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="pb-10 pt-12 sm:pb-14 sm:pt-20">
      <h1 className="max-w-4xl text-title">{title}</h1>
      <p className="mt-5 max-w-[62ch] text-lede text-ink-soft">{intro}</p>
    </div>
  );
}
