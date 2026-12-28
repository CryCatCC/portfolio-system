import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./Card";
import placeholderCover from "../assets/placeholder-cover.svg";

const meta = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    label: { control: "text" },
    tags: { control: "object" },
    href: { control: "text" },
    actionLabel: { control: "text" },
    coverAlt: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    cover: { control: false },
  },
  args: {
    title: "Flower Shop",
    description: "Кейс про дизайн лендингу квіткового магазину.",
    label: "01",
    tags: ["Web", "Landing"],
    href: "#",
    actionLabel: "Відкрити кейс",
    cover: placeholderCover,
    coverAlt: "",
    disabled: false,
    disabledReason: "Кейс скоро зʼявиться.",
  },
  // Ширина картки в сітці; без контейнера картка тягнеться на весь екран.
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
