import { Magazine } from "@/components/Magazine";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Cover } from "@/components/sections/Cover";
import { Nav } from "@/components/sections/Nav";
import { Ribbon } from "@/components/sections/Ribbon";

const pages = [
  { id: "cover", content: <Cover /> },
  { id: "about", content: <About /> },
  { id: "contact", content: <Contact /> },
];

export default function Home() {
  return (
    <div className="fit-screen relative flex min-h-screen flex-col px-8 lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:px-gutter">
      <Nav />
      <Magazine pages={pages} />
      <Ribbon />
    </div>
  );
}
