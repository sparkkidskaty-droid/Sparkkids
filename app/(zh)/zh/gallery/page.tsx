import { pageMetadata } from "@/lib/metadata";
import Gallery from "@/views/Gallery";

export const metadata = pageMetadata("zh", "gallery");

export default function Page() {
  return <Gallery lang="zh" />;
}
