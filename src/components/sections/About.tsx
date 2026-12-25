import { Bookmarks } from "@/components/Bookmarks";
import { Button } from "@/components/Button";
import { bookmarkItems } from "./bookmarkItems";

const facts = [
  "I design in Figma.",
  "I know HTML, CSS and JavaScript.",
  "I start every project with research into the audience and competitors.",
  "I draw in my free time.",
];

/** Про мене: перший розворот після обкладинки. Ліворуч біо й досвід, праворуч кілька фактів і заклик до Contact. */
export function About() {
  return (
    <section id="about" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 lg:overflow-y-auto">
      <Bookmarks items={bookmarkItems} activeHref="#about" label="Portfolio sections" className="max-w-105" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-heading text-ink">About</h1>
          <p className="text-lead text-ink">
            I&apos;m Tania, a junior UI/UX designer studying Computer Science. I design landing
            pages, apps and websites where people need to find information quickly and make a
            choice. My aim is to help users get from search to the right action without extra
            complexity.
          </p>
          <h2 className="text-caption uppercase text-ink-muted">Experience</h2>
          <p className="text-body text-ink-muted">
            My three case studies are learning projects. I made each one on my own in Figma under a
            mentor&apos;s guidance, and each took up to a month. In every project I went from
            audience and competitor research to wireframes, prototypes and final screens.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-caption uppercase text-ink-muted">A few facts</h2>
            <ul className="flex flex-col border-t border-line">
              {facts.map((fact) => (
                <li key={fact} className="border-b border-line py-3 text-body text-ink">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-body text-ink">
            I&apos;m looking for a full-time junior role, preferably remote. If you have one, write
            to me.
          </p>
          <div className="w-70 max-w-full">
            <Button href="#contact" variant="secondary" arrow fullWidth>
              Write to me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
