import Markdoc, { type Config, type Node, type RenderableTreeNodes } from "@markdoc/markdoc";
import { imageSizeOf } from "./imageSize";

// Which of our components draws which Markdoc node. The components live in sections/CaseBody.tsx.
const config: Config = {
  nodes: {
    heading: { ...Markdoc.nodes.heading, render: "Heading" },
    paragraph: { ...Markdoc.nodes.paragraph, render: "Paragraph" },
    image: { ...Markdoc.nodes.image, render: "CaseImage" },
    list: { ...Markdoc.nodes.list, render: "List" },
    link: { ...Markdoc.nodes.link, render: "TextLink" },
  },
};

type PlainTag = {
  name?: string;
  attributes?: Record<string, unknown>;
  children?: unknown[];
};

// Gives every picture its real width and height, read from the file in public/.
function addImageSizes(node: unknown) {
  if (!node || typeof node !== "object") return;
  const tag = node as PlainTag;
  if (tag.name === "CaseImage" && tag.attributes && typeof tag.attributes.src === "string") {
    const { width, height } = imageSizeOf(tag.attributes.src);
    tag.attributes.width = width;
    tag.attributes.height = height;
  }
  tag.children?.forEach(addImageSizes);
}

/**
 * Turns the text of a case from Keystatic into a tree ready to render.
 * The result is plain JSON, so it can be stored by `"use cache"`.
 */
export function toRenderableTree(node: unknown): RenderableTreeNodes {
  // Keystatic ships its own copy of Markdoc, so TypeScript sees two Node types. The tree is the same.
  const tree = Markdoc.transform(node as Node, config);
  const plain: RenderableTreeNodes = JSON.parse(JSON.stringify(tree));
  addImageSizes(plain);
  return plain;
}
