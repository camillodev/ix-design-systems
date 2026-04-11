import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

function ComponentsShowcase() {
  return (
    <div className="p-8 space-y-8 min-w-[600px]" style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}>

      {/* Login Card */}
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>Enter your credentials to continue</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="email" placeholder="email@example.com" />
          <Input type="password" placeholder="Password" />
          <Button className="w-full">Sign In</Button>
          <Button variant="outline" className="w-full">Continue with Google</Button>
        </CardContent>
      </Card>

      {/* Notification Card */}
      <Card className="max-w-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Notifications</CardTitle>
            <Badge>3 new</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3 p-2 rounded-md bg-muted">
            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
            <div>
              <p className="text-sm font-medium">New deployment</p>
              <p className="text-xs text-muted-foreground">Production build completed</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-2 rounded-md">
            <div className="w-2 h-2 rounded-full bg-destructive mt-2 shrink-0" />
            <div>
              <p className="text-sm font-medium">Build failed</p>
              <p className="text-xs text-muted-foreground">Check logs for details</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-2 rounded-md">
            <div className="w-2 h-2 rounded-full bg-muted-foreground mt-2 shrink-0" />
            <div>
              <p className="text-sm font-medium">Team invite accepted</p>
              <p className="text-xs text-muted-foreground">Nicole joined the workspace</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Card */}
      <Card className="max-w-sm">
        <CardHeader>
          <Badge variant="secondary" className="w-fit">Popular</Badge>
          <CardTitle>Pro Plan</CardTitle>
          <CardDescription>Everything you need to scale</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-3xl font-bold">$29<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">✓ Unlimited projects</li>
            <li className="flex gap-2">✓ Priority support</li>
            <li className="flex gap-2">✓ Custom domains</li>
          </ul>
          <Button className="w-full">Get Started</Button>
          <Button variant="ghost" className="w-full">Compare plans</Button>
        </CardContent>
      </Card>
    </div>
  );
}

const meta: Meta<typeof ComponentsShowcase> = {
  title: "Design System/Components",
  component: ComponentsShowcase,
};

export default meta;
type Story = StoryObj<typeof ComponentsShowcase>;

export const Default: Story = {};
