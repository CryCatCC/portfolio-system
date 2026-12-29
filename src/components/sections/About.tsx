import { Bookmarks, type BookmarkItem } from "@/components/Bookmarks";
import { SplitWords } from "@/components/sections/SplitWords";

const facts = [
  "I design in Figma.",
  "I know HTML, CSS and JavaScript.",
  "I start every project with research into the audience and competitors.",
  "I draw in my free time.",
  "I'm looking for a full-time junior role, preferably remote.",
];

/** Про мене: сторінка журналу. Секції зверху вниз: вступ, досвід, кілька фактів, заклик. */
export function About({ bookmarks }: { bookmarks: BookmarkItem[] }) {
  return (
    <section id="about" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4">
      <Bookmarks items={bookmarks} activeHref="#about" label="Portfolio sections" className="max-w-105 shrink-0" />

      <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-8">
      <section id="about-intro" aria-labelledby="about-intro-title" className="flex max-w-prose shrink-0 flex-col gap-6">
        <h1 id="about-intro-title" className="text-heading text-ink">
          <SplitWords text="I design interfaces where new users don't get lost" />
        </h1>
        <p data-intro="text" className="text-body text-ink-muted">
          I&apos;m Tania, a junior UI/UX designer studying Computer Science. I design landing pages,
          apps and websites where people need to find information quickly and make a choice. My aim
          is to help users get from search to the right action without extra complexity.
        </p>
      </section>

      <section id="about-experience" aria-labelledby="about-experience-title" className="flex max-w-prose shrink-0 flex-col gap-4">
        <h2 id="about-experience-title" data-reveal="title" className="text-lead text-ink">
          <SplitWords text="What I've worked on" reveal />
        </h2>
        <p data-intro="text" className="text-body text-ink-muted">
          My three case studies are learning projects. I made each one on my own in Figma under a
          mentor&apos;s guidance, and each took up to a month. In every project I went from audience
          and competitor research to wireframes, prototypes and final screens.
        </p>
      </section>

      </div>

      <div className="flex flex-col gap-8">
      <section id="about-facts" aria-labelledby="about-facts-title" className="flex shrink-0 flex-col gap-4">
        <h2 id="about-facts-title" data-reveal="title" className="text-lead text-ink">
          <SplitWords text="A few facts about me" reveal />
        </h2>
        <ul data-reveal="line" className="reveal-line-top flex flex-col">
          {facts.map((fact) => (
            <li key={fact} data-reveal="item" data-reveal-line className="reveal-line py-3 text-body text-ink">
              {fact}
            </li>
          ))}
        </ul>
      </section>
      </div>
      </div>
    </section>
  );
}
