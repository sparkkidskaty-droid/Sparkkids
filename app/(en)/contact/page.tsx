import { pageMetadata } from "@/lib/metadata";
import Contact from "@/views/Contact";

export const metadata = pageMetadata("en", "contact");

export default function Page() {
  return <Contact lang="en" />;
}
