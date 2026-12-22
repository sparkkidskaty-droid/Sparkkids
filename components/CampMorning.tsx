import type { Copy } from "@/lib/i18n";
import { Ball } from "./ui";

/**
 * The camp morning drawn as a tennis court: sports on one side of the net,
 * classes on the other, and the drive between them at the net.
 */
export default function CampMorning({ t }: { t: Copy["morning"] }) {
  return (
    <ol className="border-4 border-white bg-court text-white">
      <Half {...t.sports} />
      <li className="rally relative">
        <div aria-hidden className="net -mx-3 h-10 sm:-mx-6 sm:h-12" />
        <p className="flex items-center gap-3 px-5 pt-5 text-lg font-bold sm:px-10 sm:pt-7">
          <Ball className="ball-over size-6 flex-none" />
          {t.drive}
        </p>
      </li>
      <Half {...t.classes} />
    </ol>
  );
}

function Half({ time, title, body }: { time: string; title: string; body: string }) {
  return (
    <li className="grid gap-x-10 gap-y-3 px-5 py-8 sm:px-10 sm:py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end">
      <p className="font-display text-title font-extrabold tabular-nums">{time}</p>
      <div>
        <h3 className="text-3xl">{title}</h3>
        <p className="mt-2 max-w-[56ch] text-lg leading-relaxed text-on-court">{body}</p>
      </div>
    </li>
  );
}
