import { pageMetadata } from "@/lib/metadata";
import Contact from "@/views/Contact";

export const metadata = pageMetadata("zh", "contact");

export default function Page() {
  return <Contact lang="zh" />;
}
