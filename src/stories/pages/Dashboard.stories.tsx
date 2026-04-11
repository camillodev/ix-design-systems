import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Home, Search, BarChart3, Users, Settings, Bell } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Search, label: "Search", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Users, label: "Team", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const stats = [
  { label: "Total Users", value: "2,847", change: "+4.3%", up: true },
  { label: "Active Now", value: "1,203", change: "+2.1%", up: true },
  { label: "Revenue", value: "$48.2k", change: "+8.7%", up: true },
  { label: "Growth", value: "+12.5%", change: "+1.2%", up: true },
];

const activities = [
  { initials: "NC", name: "Nicole Camillo", action: "created a new project", time: "2 min ago" },
  { initials: "RP", name: "Rafael Pimenta", action: "deployed to production", time: "18 min ago" },
  { initials: "AS", name: "Ana Silva", action: "updated the billing settings", time: "1 hour ago" },
  { initials: "MF", name: "Marcos Ferreira", action: "invited 3 new members", time: "3 hours ago" },
  { initials: "JL", name: "Julia Lima", action: "completed onboarding flow", time: "5 hours ago" },
];

function DashboardPage() {
  return (
    <div
      className="flex min-h-[600px]"
      style={{ background: "hsl(var(--background))", color: "hsl(var(--foreground))" }}
    >
      {/* Sidebar */}
      <aside
        className="w-64 flex flex-col border-r border-border shrink-0"
        style={{ background: "hsl(var(--card))" }}
      >
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">IX</span>
            </div>
            <span className="font-semibold text-lg">Dashboard</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="text-xs">RC</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Rafael Camillo</p>
              <p className="text-xs text-muted-foreground truncate">rafael@impactxlab.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="h-16 border-b border-border flex items-center justify-between px-6 shrink-0"
          style={{ background: "hsl(var(--card))" }}
        >
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search..." />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">RC</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 p-6 space-y-6 overflow-auto">
          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-xs text-emerald-500 mt-1">{stat.change} from last month</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{activity.name}</span>{" "}
                        <span className="text-muted-foreground">{activity.action}</span>
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

const meta: Meta<typeof DashboardPage> = {
  title: "Pages/Dashboard",
  component: DashboardPage,
};

export default meta;
type Story = StoryObj<typeof DashboardPage>;

export const Default: Story = {};
