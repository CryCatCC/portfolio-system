import { Bookmarks } from "@/components/Bookmarks";
import { Button } from "@/components/Button";
import { bookmarkItems } from "./bookmarkItems";

const facts = [
  "I design in Figma.",
  "I know HTML, CSS and JavaScript.",
  "I start every project with research into the audience and competitors.",
  "I draw in my free time.",
  "I'm looking for a full-time junior role, preferably remote.",
];

/** Про мене: сторінка журналу. Секції зверху вниз: вступ, досвід, кілька фактів, заклик. */
export function About() {
  return (
    <section id="about" className="mx-auto flex min-h-0 w-full max-w-content flex-1 flex-col gap-8 py-4">
      <Bookmarks items={bookmarkItems} activeHref="#about" label="Portfolio sections" className="max-w-105 shrink-0" />

      <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-8">
      <section id="about-intro" aria-labelledby="about-intro-title" className="flex max-w-prose shrink-0 flex-col gap-6">
        <h1 id="about-intro-title" className="text-heading text-ink">
          I design interfaces where new users don&apos;t get lost
        </h1>
        <p className="text-body text-ink-muted">
          I&apos;m Tania, a junior UI/UX designer studying Computer Science. I design landing pages,
          apps and websites where people need to find information quickly and make a choice. My aim
          is to help users get from search to the right action without extra complexity.
        </p>
      </section>

      <section id="about-experience" aria-labelledby="about-experience-title" className="flex max-w-prose shrink-0 flex-col gap-4">
        <h2 id="about-experience-title" className="text-lead text-ink">
          What I&apos;ve worked on
        </h2>
        <p className="text-body text-ink-muted">
          My three case studies are learning projects. I made each one on my own in Figma under a
          mentor&apos;s guidance, and each took up to a month. In every project I went from audience
          and competitor research to wireframes, prototypes and final screens.
        </p>
      </section>

      </div>

      <div className="flex flex-col gap-8">
      <section id="about-facts" aria-labelledby="about-facts-title" className="flex shrink-0 flex-col gap-4">
        <h2 id="about-facts-title" className="text-lead text-ink">
          A few facts about me
        </h2>
        <ul className="flex flex-col border-t border-line">
          {facts.map((fact) => (
            <li key={fact} className="border-b border-line py-3 text-body text-ink">
              {fact}
            </li>
          ))}
        </ul>
      </section>

      <section id="about-cta" aria-labelledby="about-cta-title" className="flex shrink-0 flex-col items-start gap-4">
        <h2 id="about-cta-title" className="text-lead text-ink">
          Tell me about your project
        </h2>
        <div className="w-full md:w-fit">
          <Button href="/#contact" variant="secondary" arrow fullWidth>
            Write to me
          </Button>
        </div>
      </section>
      </div>
      </div>
    </section>
  );
}
