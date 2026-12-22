import { Sofia_Sans, Sofia_Sans_Condensed } from "next/font/google";

const body = Sofia_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const headline = Sofia_Sans_Condensed({
  variable: "--font-headline",
  subsets: ["latin"],
});

export const fontVariables = `${body.variable} ${headline.variable}`;
