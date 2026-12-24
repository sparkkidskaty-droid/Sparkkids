import { pageMetadata } from "@/lib/metadata";
import About from "@/views/About";

export const metadata = pageMetadata("en", "about");

export default function Page() {
  return <About lang="en" />;
}
