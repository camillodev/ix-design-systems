import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

const COLOR_VARS = [
  { name: "background", var: "--background" },
  { name: "foreground", var: "--foreground" },
  { name: "primary", var: "--primary" },
  { name: "primary-foreground", var: "--primary-foreground" },
  { name: "secondary", var: "--secondary" },
  { name: "secondary-foreground", var: "--secondary-foreground" },
  { name: "muted", var: "--muted" },
  { name: "muted-foreground", var: "--muted-foreground" },
  { name: "accent", var: "--accent" },
  { name: "accent-foreground", var: "--accent-foreground" },
  { name: "destructive", var: "--destructive" },
  { name: "destructive-foreground", var: "--destructive-foreground" },
  { name: "card", var: "--card" },
  { name: "card-foreground", var: "--card-foreground" },
  { name: "border", var: "--border" },
  { name: "input", var: "--input" },
  { name: "ring", var: "--ring" },
];

function Swatch({ name, cssVar }: { name: string; cssVar: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-12 h-12 rounded-md border border-border shrink-0"
        style={{ backgroundColor: `hsl(var(${cssVar}))` }}
      />
      <div>
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-muted-foreground font-mono">{cssVar}</div>
      </div>
    </div>
  );
}

function ColorPalette() {
  return (
    <div className="p-8 space-y-3 min-w-[400px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
      <h2 className="text-2xl font-bold mb-4">Color Palette</h2>
      <div className="grid grid-cols-2 gap-4">
        {COLOR_VARS.map((c) => (
          <Swatch key={c.var} name={c.name} cssVar={c.var} />
        ))}
      </div>
    </div>
  );
}

const meta: Meta<typeof ColorPalette> = {
  title: "Design System/Color Palette",
  component: ColorPalette,
};

export default meta;
type Story = StoryObj<typeof ColorPalette>;

export const Default: Story = {};
