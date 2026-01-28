import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Bot, Play, MoreHorizontal, Phone, Copy, Trash2 } from "lucide-react";
import { mockAgents, formatDateNST } from "@/lib/mockData";

export default function Agents() {
  return (
    <AppLayout
      title="AI Agents"
      subtitle="Create and manage your voice agents."
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {mockAgents.length} agents configured
          </p>
          <Button asChild>
            <Link to="/agents/new">
              <Plus className="mr-2 h-4 w-4" />
              Create Agent
            </Link>
          </Button>
        </div>

        {/* Agent Cards Grid */}
        {mockAgents.length === 0 ? (
          <Card className="p-12">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="rounded-full bg-muted p-4">
                <Bot className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">No agents yet</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Create your first AI agent to start making calls.
                </p>
              </div>
              <Button asChild>
                <Link to="/agents/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Agent
                </Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockAgents.map((agent) => (
              <Card key={agent.id} className="group relative overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{agent.name}</h3>
                        <p className="text-xs text-muted-foreground capitalize">{agent.purpose}</p>
                      </div>
                    </div>
                    <Badge
                      variant={agent.status === "active" ? "default" : "secondary"}
                      className={agent.status === "active" ? "bg-success hover:bg-success" : ""}
                    >
                      {agent.status === "active" ? "Active" : "Draft"}
                    </Badge>
                  </div>

                  {/* Voice Preview */}
                  <div className="mb-4 rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">Voice</p>
                        <p className="text-sm font-medium">{agent.voice.name}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {agent.assignedNumbers} numbers
                    </span>
                    <span>Updated {formatDateNST(agent.updatedAt)}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <Link to={`/agents/${agent.id}`}>Edit</Link>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Copy className="mr-2 h-4 w-4" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Trust signal */}
        <p className="text-center text-xs text-muted-foreground">
          Your agents are ready to receive calls. Test them before going live.
        </p>
      </div>
    </AppLayout>
  );
}
