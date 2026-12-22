import { pageMetadata } from "@/lib/metadata";
import Programs from "@/views/Programs";

export const metadata = pageMetadata("en", "programs");

export default function Page() {
  return <Programs lang="en" />;
}
