import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/**
 * Use the Theme toolbar (paintbrush icon) to switch between extracted themes.
 * All stories in this Storybook share the same global theme decorator.
 */
function ThemeShowcase() {
  return (
    <div className="space-y-6 p-8 min-w-[600px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>
      <h2 className="text-2xl font-bold">Theme Preview</h2>
      <p className="text-sm text-muted-foreground">
        Switch themes using the toolbar above (paintbrush icon).
      </p>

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
  );
}

const meta: Meta<typeof ThemeShowcase> = {
  title: "Theme Switcher",
  component: ThemeShowcase,
};

export default meta;
type Story = StoryObj<typeof ThemeShowcase>;

export const Default: Story = {};
