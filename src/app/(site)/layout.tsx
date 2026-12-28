import type { Metadata } from "next";
import { Nav } from "@/components/sections/Nav";
import { Ribbon } from "@/components/sections/Ribbon";
import { SITE_URL, pageMetadata } from "@/lib/seo";
import { inter } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  // З адреси живого сайту `metadataBase` робить повні адреси картинок для шерингу.
  metadataBase: new URL(SITE_URL),
  // Запасні метадані для сторінок без власних. Кожна сторінка задає свої через `pageMetadata`.
  // У них же підключена спільна картинка для шерингу `public/og-default.jpg`.
  ...pageMetadata({ title: "Portfolio", description: "UI/UX design portfolio" }),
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
