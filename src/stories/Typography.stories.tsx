import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

function Typography() {
  return (
    <div className="p-8 space-y-6 min-w-[500px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
      <h2 className="text-2xl font-bold mb-4">Typography Scale</h2>

      <div className="space-y-4">
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-4xl (36px)</span>
          <p className="text-4xl font-bold">The quick brown fox</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-3xl (30px)</span>
          <p className="text-3xl font-semibold">The quick brown fox</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-2xl (24px)</span>
          <p className="text-2xl font-semibold">The quick brown fox</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-xl (20px)</span>
          <p className="text-xl font-medium">The quick brown fox</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-lg (18px)</span>
          <p className="text-lg">The quick brown fox jumps over the lazy dog</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-base (16px)</span>
          <p className="text-base">The quick brown fox jumps over the lazy dog</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-sm (14px)</span>
          <p className="text-sm">The quick brown fox jumps over the lazy dog</p>
        </div>
        <div>
          <span className="text-xs text-muted-foreground font-mono">text-xs (12px)</span>
          <p className="text-xs">The quick brown fox jumps over the lazy dog</p>
        </div>
      </div>

      <div className="pt-4 border-t border-border space-y-2">
        <h3 className="text-lg font-semibold">Font Weights</h3>
        <p className="font-light">Light (300)</p>
        <p className="font-normal">Regular (400)</p>
        <p className="font-medium">Medium (500)</p>
        <p className="font-semibold">Semibold (600)</p>
        <p className="font-bold">Bold (700)</p>
      </div>

      <div className="pt-4 border-t border-border space-y-2">
        <h3 className="text-lg font-semibold">Muted Text</h3>
        <p className="text-muted-foreground">This is muted foreground text — used for descriptions and secondary content.</p>
      </div>
    </div>
  );
}

const meta: Meta<typeof Typography> = {
  title: "Design System/Typography",
  component: Typography,
};

export default meta;
type Story = StoryObj<typeof Typography>;

export const Default: Story = {};
