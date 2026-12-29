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

export const Playground: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Стани в історії перемикай мишею й клавішею Tab. Наведення: primary стає прозорою з межею `ink`, secondary чорною з текстом `canvas`. Натискання: primary `line`, secondary `ink-muted`, кнопка стискається до 98 %. Фокус з клавіатури: контур `accent`. Усі переходи плавні, 200 мс, а при `prefers-reduced-motion` без стискання, лише зміна кольору. Вимкнена кнопка (`disabled`) не реагує на наведення й натискання.",
      },
    },
  },
};
