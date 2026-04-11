import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

const SHADOW_LEVELS = [
  { name: "sm", value: "0 1px 2px 0 rgb(0 0 0 / 0.05)" },
  { name: "default", value: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)" },
  { name: "md", value: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" },
  { name: "lg", value: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" },
  { name: "xl", value: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" },
  { name: "2xl", value: "0 25px 50px -12px rgb(0 0 0 / 0.25)" },
  { name: "inner", value: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)" },
];

function Shadows() {
  return (
    <div className="p-8 space-y-6 min-w-[600px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
      <h2 className="text-2xl font-bold">Shadow Scale</h2>
      <p className="text-sm text-muted-foreground">Tailwind shadow utilities applied to card-colored boxes.</p>

      <div className="grid grid-cols-2 gap-8 pt-4">
        {SHADOW_LEVELS.map((s) => (
          <div key={s.name} className="space-y-2">
            <div
              className="h-24 rounded-lg"
              style={{
                backgroundColor: "hsl(var(--card))",
                boxShadow: s.value,
              }}
            />
            <div className="text-sm font-medium">shadow-{s.name}</div>
            <div className="text-xs text-muted-foreground font-mono break-all">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta: Meta<typeof Shadows> = {
  title: "Primitives/Shadows",
  component: Shadows,
};

export default meta;
type Story = StoryObj<typeof Shadows>;
export const Default: Story = {};
