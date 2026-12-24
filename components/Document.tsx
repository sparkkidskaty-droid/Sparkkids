import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import "@/app/globals.css";

/** The <html> shell shared by the English, Chinese and admin root layouts. */
export default function Document({
  htmlLang,
  children,
}: {
  htmlLang: string;
  children: ReactNode;
}) {
  return (
    <html lang={htmlLang} className={`${fontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
