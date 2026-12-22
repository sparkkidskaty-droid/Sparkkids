import type { Copy } from "@/lib/i18n";
import { Star } from "./ui";

/**
 * The camp morning drawn as a tennis court: sports on one side of the net,
 * classes on the other, and the drive between them at the net.
 */
export default function CampMorning({ t }: { t: Copy["morning"] }) {
  return (
    <ol className="grid border-2 border-white/85 bg-court text-white md:grid-cols-[1fr_11rem_1fr]">
      <Half {...t.sports} />
      <li className="relative flex items-center justify-center px-6 py-5 md:px-0">
        {/* The net */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-1/2 border-t-4 border-dashed border-white/85 md:inset-x-auto md:inset-y-0 md:left-1/2 md:border-l-4 md:border-t-0"
        />
        <span className="relative flex items-center gap-3 bg-court px-3 py-1 text-center font-bold leading-snug md:flex-col md:px-0 md:py-4">
          <Star className="size-5 flex-none text-gold md:size-7" />
          {t.drive}
        </span>
      </li>
      <Half {...t.classes} />
    </ol>
  );
}

function Half({ time, title, body }: { time: string; title: string; body: string }) {
  return (
    <li className="px-2 py-4 sm:px-5 sm:py-8">
      {/* Singles sidelines */}
      <div className="h-full border-y-2 border-white/40 px-4 py-6 sm:py-10">
        <p className="font-display text-section font-extrabold tabular-nums">{time}</p>
        <h3 className="mt-1 text-2xl text-on-court">{title}</h3>
        <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-on-court">{body}</p>
      </div>
    </li>
  );
}
