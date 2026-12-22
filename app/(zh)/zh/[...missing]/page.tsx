import { notFound } from "next/navigation";
import { copy } from "@/lib/i18n";

export const metadata = { title: `${copy.zh.notFound.title} | Spark Kids` };

// Sends unknown addresses to this language's not-found page.
export default function Page() {
  notFound();
}
