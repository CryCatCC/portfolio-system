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
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    placeholder: "name@example.com",
    defaultValue: "",
    error: false,
    errorMessage: "Введіть пошту у форматі name@example.com.",
    disabled: false,
  },
  // key змушує поле перемалюватись, коли змінюється значення в Controls.
  render: (args) => <Field key={String(args.defaultValue)} {...args} />,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
