import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitch, type Language } from "./LanguageSwitch";

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  argTypes: {
    value: { control: "select", options: ["en", "ua"] },
    onChange: { control: false },
  },
  args: {
    value: "en",
    onChange: () => {},
  },
  // Стан тримає історія: клік по мові справді перемикає активну.
  render: function Render(args) {
    const [language, setLanguage] = useState<Language>(args.value);
    return (
      <LanguageSwitch
        {...args}
        key={args.value}
        value={language}
        onChange={(next) => {
          setLanguage(next);
          args.onChange(next);
        }}
      />
    );
  },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
