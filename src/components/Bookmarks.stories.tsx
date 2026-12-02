import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bookmarks } from "./Bookmarks";

const meta = {
  title: "Components/Bookmarks",
  component: Bookmarks,
  argTypes: {
    activeHref: {
      control: "select",
      options: ["", "#about", "#flower-shop", "#recipes", "#cultural-map", "#contact"],
    },
    label: { control: "text" },
    items: { control: false },
  },
  args: {
    items: [
      { label: "About", href: "#about", tone: "line" },
      { label: "01. Flower Shop", href: "#flower-shop", tone: "flower" },
      { label: "02. Recipes", href: "#recipes", tone: "recipes" },
      { label: "03. Cultural Map", href: "#cultural-map", tone: "map" },
      { label: "Contact", href: "#contact", tone: "line" },
    ],
    activeHref: "#flower-shop",
    label: "Sections",
  },
} satisfies Meta<typeof Bookmarks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
