import { useParams } from "react-router-dom";
import { AppHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Play,
  Pause,
  Phone,
  CheckCircle,
  XCircle,
  Voicemail,
  Download,
  Bot,
} from "lucide-react";
import {
  mockCampaigns,
  mockCalls,
  formatDuration,
  formatDate,
} from "@/lib/mock-data";

const statusIcons: Record<string, React.ReactNode> = {
  received: <CheckCircle className="h-4 w-4 text-success" />,
  not_received: <XCircle className="h-4 w-4 text-destructive" />,
  voicemail: <Voicemail className="h-4 w-4 text-warning" />,
  busy: <Phone className="h-4 w-4 text-muted-foreground" />,
  failed: <XCircle className="h-4 w-4 text-destructive" />,
};

const statusLabels: Record<string, string> = {
  received: "Answered",
  not_received: "No Answer",
  voicemail: "Voicemail",
  busy: "Busy",
  failed: "Failed",
};

const CampaignDetail = () => {
  const { id } = useParams();
  const campaign = mockCampaigns.find((c) => c.id === id) || mockCampaigns[0];
  const campaignCalls = mockCalls.filter((c) => c.campaignId === campaign.id);

  const stats = {
    totalCalls: campaign.totalNumbers,
    received: campaignCalls.filter((c) => c.status === "received").length,
    notReceived: campaignCalls.filter((c) => c.status === "not_received").length,
    voicemail: campaignCalls.filter((c) => c.status === "voicemail").length,
  };

  const progressPercent = (campaign.completedCalls / campaign.totalNumbers) * 100;

  return (
    <div className="flex flex-col">
      <AppHeader
        title={campaign.name}
        subtitle={`Campaign • ${campaign.agentName}`}
      />

      <div className="flex-1 space-y-6 p-6">
        {/* Campaign Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Badge
              className={
                campaign.status === "running"
                  ? "bg-success/10 text-success"
                  : campaign.status === "paused"
                  ? "bg-warning/10 text-warning"
                  : "bg-muted text-muted-foreground"
              }
            >
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Started {formatDate(campaign.createdAt)}
            </span>
          </div>

          {campaign.status === "running" && (
            <Button variant="outline" className="gap-2">
              <Pause className="h-4 w-4" />
              Pause Campaign
            </Button>
          )}
          {campaign.status === "paused" && (
            <Button className="gap-2">
              <Play className="h-4 w-4" />
              Resume Campaign
            </Button>
          )}
        </div>

        {/* Progress Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Campaign Progress</span>
              <span className="text-sm text-muted-foreground">
                {campaign.completedCalls} of {campaign.totalNumbers} calls
              </span>
            </div>
            <Progress value={progressPercent} className="h-3" />
            <p className="mt-2 text-xs text-muted-foreground">
              {progressPercent.toFixed(0)}% complete
            </p>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Numbers
              </CardTitle>
              <Phone className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCalls}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Answered
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{stats.received}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                No Answer
              </CardTitle>
              <XCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {stats.notReceived}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Voicemail
              </CardTitle>
              <Voicemail className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.voicemail}</div>
            </CardContent>
          </Card>
        </div>

        {/* Agent Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Agent Used</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium">{campaign.agentName}</p>
                <p className="text-sm text-muted-foreground">
                  Voice AI Agent • Sales
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calls Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Call History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Phone Number</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Summary</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead className="w-20">Recording</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaignCalls.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell className="font-mono">{call.phoneNumber}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        {statusIcons[call.status]}
                        {statusLabels[call.status]}
                      </span>
                    </TableCell>
                    <TableCell>{formatDuration(call.duration)}</TableCell>
                    <TableCell className="max-w-xs">
                      <p className="truncate text-sm text-muted-foreground">
                        {call.summary}
                      </p>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(call.createdAt)}
                    </TableCell>
                    <TableCell>
                      {call.recordingUrl ? (
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CampaignDetail;
