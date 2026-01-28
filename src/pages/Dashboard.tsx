import { AppLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Megaphone,
  Phone,
  PhoneCall,
  TrendingUp,
  TrendingDown,
  Plus,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  mockDashboardStats,
  mockRecentActivity,
  mockWeeklyCallVolume,
  formatTimeNST,
  formatDateNST,
} from "@/lib/mockData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const stats = mockDashboardStats;

  return (
    <AppLayout title="Dashboard" subtitle="Welcome back. Here's your overview.">
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Active Agents"
            value={stats.activeAgents}
            subtitle={`${stats.totalAgents} total agents`}
            icon={Bot}
            iconColor="text-primary"
          />
          <MetricCard
            title="Active Campaigns"
            value={stats.activeCampaigns}
            subtitle={`${stats.totalCampaigns} total campaigns`}
            icon={Megaphone}
            iconColor="text-chart-2"
          />
          <MetricCard
            title="Calls Today"
            value={stats.callsToday}
            trend={stats.callsTrend}
            icon={PhoneCall}
            iconColor="text-chart-3"
          />
          <MetricCard
            title="Success Rate"
            value={`${stats.successRate}%`}
            trend={stats.successTrend}
            icon={TrendingUp}
            iconColor="text-chart-4"
          />
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/agents/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Agent
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/campaigns/new">
                  <Megaphone className="mr-2 h-4 w-4" />
                  Start Campaign
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/phone-numbers">
                  <Phone className="mr-2 h-4 w-4" />
                  Add Phone Number
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Charts and Activity */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Call Volume Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-medium">Call Volume</CardTitle>
              <span className="text-sm text-muted-foreground">Last 7 days</span>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockWeeklyCallVolume}>
                    <defs>
                      <linearGradient id="callsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="calls"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fill="url(#callsGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">
                View all
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <ActivityIcon type={activity.type} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {activity.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatTimeNST(activity.timestamp)} NST
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trust signal */}
        <p className="text-center text-xs text-muted-foreground">
          Calls are recorded for quality and compliance. All times shown in Nepal Standard Time (NST).
        </p>
      </div>
    </AppLayout>
  );
}

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  icon: React.ElementType;
  iconColor?: string;
}

function MetricCard({ title, value, subtitle, trend, icon: Icon, iconColor }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">{value}</p>
            {subtitle && (
              <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            )}
            {trend !== undefined && (
              <div className={`mt-1 flex items-center gap-1 text-sm ${trend >= 0 ? "text-success" : "text-destructive"}`}>
                {trend >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>{trend >= 0 ? "+" : ""}{trend}%</span>
                <span className="text-muted-foreground">vs last week</span>
              </div>
            )}
          </div>
          <div className={`rounded-lg bg-muted p-2.5 ${iconColor}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityIcon({ type }: { type: string }) {
  const iconMap: Record<string, { icon: React.ElementType; color: string }> = {
    call: { icon: PhoneCall, color: "bg-chart-3/10 text-chart-3" },
    campaign: { icon: Megaphone, color: "bg-chart-2/10 text-chart-2" },
    agent: { icon: Bot, color: "bg-primary/10 text-primary" },
    number: { icon: Phone, color: "bg-chart-4/10 text-chart-4" },
  };

  const { icon: Icon, color } = iconMap[type] || { icon: PhoneCall, color: "bg-muted text-muted-foreground" };

  return (
    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${color}`}>
      <Icon className="h-4 w-4" />
    </div>
  );
}
