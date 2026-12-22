import { pageMetadata } from "@/lib/metadata";
import GetInvolved from "@/views/GetInvolved";

export const metadata = pageMetadata("zh", "getInvolved");

export default function Page() {
  return <GetInvolved lang="zh" />;
}
