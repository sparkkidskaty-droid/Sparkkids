import { pageMetadata } from "@/lib/metadata";
import Gallery from "@/views/Gallery";

export const metadata = pageMetadata("en", "gallery");

export default function Page() {
  return <Gallery lang="en" />;
}
