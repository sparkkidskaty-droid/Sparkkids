import type { Metadata } from "next";
import Document from "@/components/Document";
import { SITE_URL } from "@/lib/i18n";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Document htmlLang="en">
      <main className="flex-1 bg-wash">{children}</main>
    </Document>
  );
}
