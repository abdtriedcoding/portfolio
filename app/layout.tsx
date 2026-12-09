import "@/app/globals.css";
import { Fraunces, Instrument_Sans } from "next/font/google";
import PlausibleProvider from "next-plausible";

import { SiteShell } from "@/components/shell/site-shell";
import { constructMetadata } from "@/lib/utils";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = constructMetadata();

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <PlausibleProvider enabled domain="abdullahsidd.vercel.app" />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
