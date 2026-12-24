import { pageMetadata } from "@/lib/metadata";
import Home from "@/views/Home";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return <Home lang="en" />;
}
