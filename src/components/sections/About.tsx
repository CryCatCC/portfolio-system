import { Bookmarks } from "@/components/Bookmarks";
import { bookmarkItems } from "./bookmarkItems";

const skills = [
  "Figma",
  "User and competitor research",
  "Wireframes",
  "Prototypes",
  "HTML / CSS / JavaScript",
  "Working with AI tools",
];

/** Про мене: перший розворот після обкладинки. Ліворуч текст, праворуч перелік навичок. */
export function About() {
  return (
    <section id="about" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4 lg:overflow-y-auto">
      <Bookmarks items={bookmarkItems} activeHref="#about" label="Portfolio sections" className="max-w-105" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-heading text-ink">About</h1>
          <p className="text-lead text-ink">
            I&apos;m Tania, a junior UI/UX designer studying Computer Science. I know HTML, CSS and
            JavaScript, so I design interfaces with development in mind.
          </p>
          <p className="text-body text-ink-muted">
            I design landing pages, apps and websites where people need to find information quickly
            and make a choice. My aim is to help users get from search to the right action without
            extra complexity.
          </p>
          <p className="text-body text-ink-muted">
            My three case studies are learning projects, made on my own in Figma under a
            mentor&apos;s guidance. Each took up to a month and covers the full path: audience and
            competitor research, wireframes, prototypes and final screens.
          </p>
          <p className="text-body text-ink-muted">
            Outside of design I draw, which keeps my eye for composition sharp. I&apos;m looking for
            a full-time junior role, preferably remote.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-caption uppercase text-ink-muted">Skills</h2>
          <ul className="flex flex-col border-t border-line">
            {skills.map((skill) => (
              <li key={skill} className="border-b border-line py-3 text-body text-ink">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
