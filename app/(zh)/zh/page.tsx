import { pageMetadata } from "@/lib/metadata";
import Home from "@/views/Home";

export const metadata = pageMetadata("zh", "home");

export default function Page() {
  return <Home lang="zh" />;
}
