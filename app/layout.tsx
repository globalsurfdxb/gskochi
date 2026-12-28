import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IntroAnimation } from "@/components/IntroAnimation";
import { JsonLd } from "@/components/JsonLd";
import { LogoSprite } from "@/components/LogoSprite";
import { RouteFocus } from "@/components/RouteFocus";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/lib/structured-data";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export const viewport: Viewport = { colorScheme: "light", themeColor: "#f4f1ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <LogoSprite />
        <IntroAnimation />
        <RouteFocus />
        <div className="mx-auto grid max-w-[1800px] grid-cols-[minmax(0,1fr)] gap-gutter p-gutter">
          <Header />
          <main className="grid grid-cols-[minmax(0,1fr)] gap-gutter">{children}</main>
          <Footer />
        </div>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
