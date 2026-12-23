import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field } from "./Field";

const meta = {
  title: "Components/Field",
  component: Field,
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    errorPrefix: { control: "text" },
    multiline: { control: "boolean" },
    id: { control: "text" },
    autoComplete: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    placeholder: "name@example.com",
    defaultValue: "",
    error: false,
    errorMessage: "Введіть пошту у форматі name@example.com.",
    errorPrefix: "Помилка:",
    multiline: false,
    id: "",
    autoComplete: "email",
    disabled: false,
  },
  // key змушує поле перемалюватись, коли змінюється значення в Controls.
  // Порожній id у Controls означає «згенеруй сам», тому його не передаємо.
  render: ({ id, ...args }) => (
    <Field key={`${args.defaultValue}-${args.multiline}`} {...args} id={id || undefined} />
  ),
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
