import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

const RADIUS_LEVELS = [
  { name: "none", value: "0" },
  { name: "sm", value: "calc(var(--radius) - 4px)" },
  { name: "md", value: "calc(var(--radius) - 2px)" },
  { name: "lg", value: "var(--radius)" },
  { name: "xl", value: "calc(var(--radius) + 4px)" },
  { name: "2xl", value: "calc(var(--radius) + 8px)" },
  { name: "full", value: "9999px" },
];

function BorderRadius() {
  return (
    <div className="p-8 space-y-6 min-w-[600px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
      <h2 className="text-2xl font-bold">Border Radius Scale</h2>
      <p className="text-sm text-muted-foreground">Based on --radius CSS variable. Current value: var(--radius).</p>

      <div className="grid grid-cols-4 gap-6 pt-4">
        {RADIUS_LEVELS.map((r) => (
          <div key={r.name} className="space-y-2 text-center">
            <div
              className="w-20 h-20 mx-auto border-2 border-primary"
              style={{
                backgroundColor: "hsl(var(--card))",
                borderRadius: r.value,
              }}
            />
            <div className="text-sm font-medium">rounded-{r.name}</div>
            <div className="text-xs text-muted-foreground font-mono">{r.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta: Meta<typeof BorderRadius> = {
  title: "Primitives/Border Radius",
  component: BorderRadius,
};

export default meta;
type Story = StoryObj<typeof BorderRadius>;
export const Default: Story = {};
