import type { Metadata, Viewport } from "next";
import { Berkshire_Swash, Nunito, Rancho, Vollkorn } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteWide } from "@/components/site-wide";
import { business } from "@/lib/comins-township";
import { menus } from "@/lib/menus";
import "./globals.css";

const berkshire = Berkshire_Swash({ weight: "400", subsets: ["latin"], variable: "--font-berkshire" });
const vollkorn = Vollkorn({ subsets: ["latin"], variable: "--font-vollkorn" });
const rancho = Rancho({ weight: "400", subsets: ["latin"], variable: "--font-rancho" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const FONTS = [berkshire, vollkorn, rancho, nunito].map((f) => f.variable).join(" ");

/** The page's own color, around the site on a phone. */
export const viewport: Viewport = { themeColor: "#fffdf9" };

/** Made again once a day, so the footer's year is right on January 1. Next reads only a plain number here. */
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name, template: `%s | ${business.name}` },
  description: business.description,
  applicationName: business.name,
  appleWebApp: { title: business.name },
  openGraph: { siteName: business.name, type: "website", locale: "en_US" },
  formatDetection: { telephone: false, email: false, address: false, date: false, url: false },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { menu, button, columns } = await menus();
  return (
    <html lang="en" className={FONTS}>
      <body>
        <Header menu={menu} button={button} />
        {children}
        <Footer columns={columns} />
        <SiteWide />
      </body>
    </html>
  );
}
