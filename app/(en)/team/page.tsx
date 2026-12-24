import { pageMetadata } from "@/lib/metadata";
import Team from "@/views/Team";

export const metadata = pageMetadata("en", "team");

export default function Page() {
  return <Team lang="en" />;
}
