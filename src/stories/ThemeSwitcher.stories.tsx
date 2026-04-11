import React, { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// Dynamic theme loader — injects CSS vars from extracted themes
function ThemeProvider({ theme, children }: { theme: string; children: React.ReactNode }) {
  const [css, setCss] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    if (!theme || theme === "default") {
      setCss(null);
      setMetadata(null);
      return;
    }
    // Load the theme's globals.css
    import(`../themes/${theme}/globals.css?raw`)
      .then((mod) => setCss(mod.default))
      .catch(() => setCss(null));

    import(`../themes/${theme}/metadata.json`)
      .then((mod) => setMetadata(mod.default || mod))
      .catch(() => setMetadata(null));
  }, [theme]);

  return (
    <div>
      {css && <style>{css}</style>}
      {metadata && (
        <div className="mb-4 text-xs text-muted-foreground">
          Theme: <strong>{metadata.name}</strong> | Source: {metadata.sourceUrl} | Extracted: {metadata.extractedAt?.split("T")[0]}
        </div>
      )}
      {children}
    </div>
  );
}

function ThemeShowcase({ theme }: { theme: string }) {
  return (
    <ThemeProvider theme={theme}>
      <div className="space-y-6 p-8 min-w-[600px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
        <h2 className="text-2xl font-bold">Theme Preview</h2>

        {/* Buttons */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Buttons</h3>
          <div className="flex gap-2 flex-wrap">
            <Button variant="default">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        {/* Badges */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Badges</h3>
          <div className="flex gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </div>

        {/* Input */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Inputs</h3>
          <div className="flex gap-2 max-w-md">
            <Input placeholder="Type something..." />
            <Button>Submit</Button>
          </div>
        </div>

        {/* Card */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Card</h3>
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description with muted text styling.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Card content area with regular foreground text.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ThemeProvider>
  );
}

const meta: Meta<typeof ThemeShowcase> = {
  title: "Design System/Theme Switcher",
  component: ThemeShowcase,
  argTypes: {
    theme: {
      control: "select",
      options: ["default", "spotify", "linear", "vercel", "stripe"],
      description: "Select an extracted theme to preview",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ThemeShowcase>;

export const Default: Story = {
  args: { theme: "default" },
};

export const Spotify: Story = {
  args: { theme: "spotify" },
};

export const Linear: Story = {
  args: { theme: "linear" },
};
