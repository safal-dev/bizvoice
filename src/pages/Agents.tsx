import { useState } from "react";
import { Link } from "react-router-dom";
import { AppHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  MoreVertical,
  Bot,
  Phone,
  Play,
  Pencil,
  Copy,
  Trash2,
} from "lucide-react";
import { mockAgents, formatDate, mockVoices } from "@/lib/mock-data";

const purposeLabels: Record<string, string> = {
  sales: "Sales",
  support: "Support",
  reminder: "Reminder",
  survey: "Survey",
  custom: "Custom",
};

const Agents = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAgents = mockAgents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <AppHeader
        title="AI Agents"
        subtitle="Create and manage your voice AI agents"
      />

      <div className="flex-1 space-y-6 p-6">
        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search agents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 sm:w-80"
            />
          </div>

          <Button asChild className="gap-2">
            <Link to="/agents/new">
              <Plus className="h-4 w-4" />
              Create Agent
            </Link>
          </Button>
        </div>

        {/* Agent Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAgents.map((agent) => (
            <Card key={agent.id} className="group relative overflow-hidden transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{agent.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {purposeLabels[agent.purpose]}
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover">
                      <DropdownMenuItem asChild>
                        <Link to={`/agents/${agent.id}`} className="flex items-center gap-2">
                          <Pencil className="h-4 w-4" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2">
                        <Copy className="h-4 w-4" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-destructive">
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Description */}
                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                  {agent.description}
                </p>

                {/* Voice Preview */}
                <div className="mt-4 flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Play className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{agent.voiceName}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 text-xs">
                    Preview
                  </Button>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {agent.assignedNumbers} numbers
                    </span>
                  </div>
                  <Badge
                    variant={agent.status === "active" ? "default" : "secondary"}
                  >
                    {agent.status === "active" ? "Active" : "Draft"}
                  </Badge>
                </div>

                {/* Updated date */}
                <p className="mt-3 text-xs text-muted-foreground">
                  Updated {formatDate(agent.updatedAt)}
                </p>
              </CardContent>
            </Card>
          ))}

          {/* Empty State */}
          {filteredAgents.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-12">
              <Bot className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">No agents found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {searchQuery
                  ? "Try adjusting your search"
                  : "Create your first AI agent to get started"}
              </p>
              {!searchQuery && (
                <Button asChild className="mt-4 gap-2">
                  <Link to="/agents/new">
                    <Plus className="h-4 w-4" />
                    Create Agent
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Agents;
