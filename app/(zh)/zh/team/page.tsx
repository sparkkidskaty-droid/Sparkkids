import { pageMetadata } from "@/lib/metadata";
import Team from "@/views/Team";

export const metadata = pageMetadata("zh", "team");

export default function Page() {
  return <Team lang="zh" />;
}
