import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialButton } from "./SocialButton";

const meta = {
  title: "Components/SocialButton",
  component: SocialButton,
  argTypes: {
    icon: { control: "select", options: ["mail", "linkedin", "behance"] },
    label: { control: "text" },
    href: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    icon: "mail",
    label: "Написати на пошту",
    href: "#contact",
    disabled: false,
    disabledReason: "Профіль зʼявиться пізніше.",
  },
} satisfies Meta<typeof SocialButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
