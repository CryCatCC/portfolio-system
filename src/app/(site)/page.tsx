import { Magazine } from "@/components/Magazine";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Cover } from "@/components/sections/Cover";
import { Work } from "@/components/sections/Work";
import { getVisibleCases } from "@/lib/cases";

export default async function Home() {
  const cases = await getVisibleCases();

  const pages = [
    { id: "cover", content: <Cover /> },
    { id: "about", content: <About /> },
    { id: "work", content: <Work cases={cases} /> },
    { id: "contact", content: <Contact /> },
  ];

  return <Magazine pages={pages} />;
}
