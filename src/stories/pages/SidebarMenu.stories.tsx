import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Home,
  Search,
  Settings,
  Users,
  BarChart3,
  Bell,
  Music,
  Heart,
  Plus,
  Folder,
  FileText,
  Mail,
  Calendar,
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", active: false },
  { icon: BarChart3, label: "Dashboard", active: true },
  { icon: Mail, label: "Inbox", active: false, badge: "3" },
  { icon: Users, label: "Team", active: false },
  { icon: Calendar, label: "Calendar", active: false },
  { icon: FileText, label: "Documents", active: false },
  { icon: Folder, label: "Projects", active: false, badge: "12" },
  { icon: Bell, label: "Notifications", active: false },
];

const libraryItems = [
  { icon: Music, label: "My Playlist #1" },
  { icon: Heart, label: "Liked Songs" },
  { icon: Music, label: "Focus Mix" },
  { icon: Music, label: "Chill Vibes" },
];

function SidebarMenuPage() {
  return (
    <div
      className="flex min-h-[600px]"
      style={{
        background: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
      }}
    >
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col">
        {/* Top: Logo */}
        <div className="px-4 py-5 flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">IX</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm leading-none">Impact X</span>
            <span className="text-[10px] text-muted-foreground">v2.4.0</span>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 pb-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-9 h-9 bg-muted/50 border-transparent focus:border-border"
            />
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex-1 px-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  item.active
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge
                    variant={item.active ? "default" : "secondary"}
                    className="h-5 min-w-[20px] flex items-center justify-center text-[10px] px-1.5"
                  >
                    {item.badge}
                  </Badge>
                )}
              </button>
            );
          })}

          {/* Section Divider */}
          <div className="pt-4 pb-1">
            <Separator />
            <p className="px-3 pt-3 pb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Library
            </p>
          </div>

          {/* Secondary Nav */}
          {libraryItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-foreground hover:bg-muted transition-colors"
              >
                <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            );
          })}

          {/* Add Playlist Button */}
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <Plus className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-left">New Playlist</span>
          </button>
        </nav>

        {/* Bottom: User */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs font-medium">RC</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-none truncate">Rafael Camillo</p>
              <p className="text-xs text-muted-foreground truncate">Admin</p>
            </div>
            <button className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Placeholder */}
      <main className="flex-1 bg-background p-8">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-muted-foreground mb-6">
            Welcome back, Rafael. Here is your overview.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: "Total Users", value: "2,847" },
              { label: "Active Now", value: "184" },
              { label: "Revenue", value: "$12.4k" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border bg-card p-4"
              >
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card h-48 flex items-center justify-center text-muted-foreground text-sm">
            Chart placeholder
          </div>
        </div>
      </main>
    </div>
  );
}

const meta: Meta<typeof SidebarMenuPage> = {
  title: "Pages/Sidebar Menu",
  component: SidebarMenuPage,
};

export default meta;
type Story = StoryObj<typeof SidebarMenuPage>;

export const Default: Story = {};
