import { ViewTransition } from "react";
import { Magazine } from "@/components/Magazine";
import { About } from "@/components/sections/About";
import { getBookmarkItems } from "@/components/sections/bookmarkItems";
import { Contact } from "@/components/sections/Contact";
import { Cover } from "@/components/sections/Cover";
import { getVisibleCases } from "@/lib/cases";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tetiana CH, junior UI/UX designer",
  description:
    "Portfolio of Tetiana CH, a junior UI/UX designer: case studies in web and mobile design, process and contact.",
});

export default async function Home() {
  // Закладки проєктів будуються з опублікованих кейсів: чернеток у них немає.
  const bookmarks = getBookmarkItems(await getVisibleCases());

  const pages = [
    { id: "cover", content: <Cover bookmarks={bookmarks} /> },
    { id: "about", content: <About bookmarks={bookmarks} /> },
    { id: "contact", content: <Contact bookmarks={bookmarks} /> },
  ];

  return (
    <ViewTransition name="page" share="page-fade" default="none">
      <Magazine pages={pages} />
    </ViewTransition>
  );
}
