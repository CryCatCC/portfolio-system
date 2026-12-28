import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { Ribbon } from "@/components/sections/Ribbon";
import { inter } from "../fonts";
import "../globals.css";

// Без повної адреси сайту месенджери не покажуть картинку для шерингу. На Vercel адреса береться зі змінної середовища.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Portfolio",
  description: "UI/UX design portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={inter.variable}>
      <body>
        <div className="fit-screen relative flex min-h-screen flex-col px-8 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-gutter">
          <Nav />
          {children}
          <Ribbon />
        </div>
      </body>
    </html>
  );
}
