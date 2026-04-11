import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  Search,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

interface TeamMember {
  name: string;
  initials: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  joined: string;
}

const members: TeamMember[] = [
  {
    name: "Rafael Camillo",
    initials: "RC",
    email: "rafael@impactxlab.com",
    role: "Admin",
    status: "Active",
    joined: "Jan 15, 2024",
  },
  {
    name: "Nicole Ferreira",
    initials: "NF",
    email: "nicole@impactxlab.com",
    role: "Designer",
    status: "Active",
    joined: "Feb 03, 2024",
  },
  {
    name: "Lucas Andrade",
    initials: "LA",
    email: "lucas.andrade@company.com",
    role: "Developer",
    status: "Active",
    joined: "Mar 12, 2024",
  },
  {
    name: "Marina Costa",
    initials: "MC",
    email: "marina.costa@company.com",
    role: "Product Manager",
    status: "Active",
    joined: "Apr 20, 2024",
  },
  {
    name: "Pedro Santos",
    initials: "PS",
    email: "pedro.santos@company.com",
    role: "Developer",
    status: "Inactive",
    joined: "May 08, 2024",
  },
  {
    name: "Camila Rocha",
    initials: "CR",
    email: "camila.rocha@company.com",
    role: "Designer",
    status: "Active",
    joined: "Jun 14, 2024",
  },
  {
    name: "Thiago Oliveira",
    initials: "TO",
    email: "thiago.oliveira@company.com",
    role: "QA Engineer",
    status: "Inactive",
    joined: "Jul 22, 2024",
  },
  {
    name: "Juliana Mendes",
    initials: "JM",
    email: "juliana.mendes@company.com",
    role: "Developer",
    status: "Active",
    joined: "Aug 30, 2024",
  },
];

function ContentTablesPage() {
  return (
    <div
      className="min-h-[600px] w-full p-8"
      style={{
        background: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
      }}
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Team Members</h1>
        <p className="text-muted-foreground mt-1">
          Manage your team and their account permissions.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            className="pl-9 h-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button size="sm" className="h-9 gap-2">
            <Plus className="h-4 w-4" />
            Add Member
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Name
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Email
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Role
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground">
                Joined
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider font-medium text-muted-foreground w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member, index) => (
              <TableRow
                key={member.email}
                className={index % 2 === 1 ? "bg-muted/50" : ""}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs font-medium">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm">{member.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {member.email}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-normal">
                    {member.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={member.status === "Active" ? "default" : "secondary"}
                  >
                    {member.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {member.joined}
                </TableCell>
                <TableCell>
                  <button className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-muted-foreground">
          Showing 1-8 of 24 members
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

const meta: Meta<typeof ContentTablesPage> = {
  title: "Pages/Content & Tables",
  component: ContentTablesPage,
};

export default meta;
type Story = StoryObj<typeof ContentTablesPage>;

export const Default: Story = {};
