import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    arrow: { control: "boolean" },
    fullWidth: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Open portfolio",
    variant: "secondary",
    size: "lg",
    disabled: false,
    disabledReason: "Кнопка недоступна, поки не заповнені обов'язкові поля.",
    arrow: true,
    fullWidth: true,
  },
  // Ширина кнопки на макеті першого екрана ≈ 280 px; без контейнера fullWidth тягнеться на весь екран.
  decorators: [
    (Story) => (
      <div className="w-70">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
