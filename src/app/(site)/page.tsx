import { Magazine } from "@/components/Magazine";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Cover } from "@/components/sections/Cover";

const pages = [
  { id: "cover", content: <Cover /> },
  { id: "about", content: <About /> },
  { id: "contact", content: <Contact /> },
];

export default function Home() {
  return <Magazine pages={pages} />;
}
