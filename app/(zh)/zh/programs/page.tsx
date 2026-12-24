import { pageMetadata } from "@/lib/metadata";
import Programs from "@/views/Programs";

export const metadata = pageMetadata("zh", "programs");

export default function Page() {
  return <Programs lang="zh" />;
}
