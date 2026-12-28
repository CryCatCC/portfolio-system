import { collection, config, fields } from "@keystatic/core";

// Images of the cases live in public/images/work/. Keystatic adds a folder named after
// the case address (slug) by itself, so the path has no {slug} in it.
const IMAGE_DIRECTORY = "public/images/work";
const IMAGE_PUBLIC_PATH = "/images/work/";

// Lowercase latin letters and digits, words separated by single hyphens.
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// GitHub mode on the live site (a production build), local mode in `npm run dev`.
// To create the GitHub App from the local admin, start dev once with
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1: that variable switches local dev to GitHub mode too.
// NODE_ENV and NEXT_PUBLIC_* are fixed at build time, so the browser part of the admin sees the same value.
const useGitHub = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  locale: "en-US",
  // Saves go straight to the default branch (main) of the repository, no extra branches.
  storage: useGitHub ? { kind: "github", repo: "CryCatCC/portfolio-system" } : { kind: "local" },
  ui: {
    brand: { name: "Portfolio" },
    navigation: ["work"],
  },
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "slug",
      // The case text is the main document in the middle, the other fields are on the side.
      entryLayout: "content",
      format: { contentField: "content" },
      // Besides the title, the list in the admin shows the order and the draft flag.
      columns: ["order", "draft"],
      schema: {
        slug: fields.slug({
          name: {
            label: "Title",
            description:
              "Say what was done, not only the name of the company or app. Shown on the case card and at the top of the case page.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address (slug)",
            description:
              "The last part of the page link, for example food-delivery-redesign gives /work/food-delivery-redesign. Type it yourself, in latin letters. Only small letters, digits and hyphens are allowed. Do not change it after the case is published: the old link will stop working.",
            // The address is typed by hand, so it is not filled in from the title.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: SLUG_PATTERN,
                message:
                  "Use only small latin letters, digits and hyphens, for example food-delivery-redesign. No spaces, capital letters or hyphens at the start or end.",
              },
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What you did in this project, in your own words. For example: UX/UI designer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was made, for example 2025.",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Order in the list",
          description:
            "A number that sets the place of the case on the site: 1 is first, 2 is second. Do not give two cases the same number.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag", validation: { isRequired: true } }), {
          label: "Tags",
          description: "One to three short labels for the platform or type of the project, for example Mobile or Landing.",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1, max: 3 } },
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two short sentences on one line, up to 160 characters. Shown on the case card and in search results.",
          validation: { isRequired: true, length: { max: 160 } },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture on the case card in the list of works. Landscape, ratio 3:2.",
          directory: IMAGE_DIRECTORY,
          publicPath: IMAGE_PUBLIC_PATH,
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Say in one sentence what is on the cover. It is read aloud for people who cannot see the picture and shown if the picture does not load.",
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description:
            "The picture people see when the link to this case is shared in a messenger or social network. JPG, 1200 x 630 px. It is different from the cover.",
          directory: IMAGE_DIRECTORY,
          publicPath: IMAGE_PUBLIC_PATH,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick it to hide this case from the site while you are still working on it.",
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The main text of the case. Add headings, paragraphs and pictures in any order: the task, the process, the solution, the result.",
          options: {
            image: { directory: IMAGE_DIRECTORY, publicPath: IMAGE_PUBLIC_PATH },
          },
        }),
      },
    }),
  },
});
