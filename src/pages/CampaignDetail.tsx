import { useParams, Link } from "react-router-dom";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  ArrowLeft,
  Pause,
  Play,
  Phone,
  PhoneOff,
  Voicemail,
  Clock,
  CheckCircle,
  Download,
} from "lucide-react";
import {
  mockCampaigns,
  mockCallLogs,
  formatDateNST,
  formatTimeNST,
  formatDuration,
} from "@/lib/mockData";

export default function CampaignDetail() {
  const { id } = useParams();
  const campaign = mockCampaigns.find((c) => c.id === id) || mockCampaigns[0];
  const campaignCalls = mockCallLogs.filter((call) => call.campaign.id === campaign.id);

  const progress = campaign.totalNumbers > 0
    ? Math.round((campaign.completedCalls / campaign.totalNumbers) * 100)
    : 0;

  const receivedCalls = campaignCalls.filter((c) => c.status === "received").length;
  const notReceivedCalls = campaignCalls.filter((c) => c.status === "not_received").length;
  const voicemailCalls = campaignCalls.filter((c) => c.status === "voicemail").length;

  return (
    <AppLayout
      title={campaign.name}
      subtitle={campaign.description}
    >
      <div className="space-y-6">
        {/* Back & Actions */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link to="/campaigns">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Campaigns
            </Link>
          </Button>

          <div className="flex items-center gap-3">
            {campaign.status === "running" && (
              <Button variant="outline">
                <Pause className="mr-2 h-4 w-4" />
                Pause Campaign
              </Button>
            )}
            {campaign.status === "paused" && (
              <Button>
                <Play className="mr-2 h-4 w-4" />
                Resume Campaign
              </Button>
            )}
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Status Header */}
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Badge
                  className={
                    campaign.status === "running"
                      ? "bg-success/10 text-success"
                      : campaign.status === "completed"
                      ? "bg-primary/10 text-primary"
                      : campaign.status === "paused"
                      ? "bg-warning/10 text-warning"
                      : "bg-muted text-muted-foreground"
                  }
                >
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  Agent: <Link to={`/agents/${campaign.agent.id}`} className="text-primary hover:underline">{campaign.agent.name}</Link>
                </span>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-2xl font-semibold">{progress}%</p>
                  <p className="text-sm text-muted-foreground">Complete</p>
                </div>
                <Progress value={progress} className="w-32 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2.5">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">{campaign.totalNumbers}</p>
                  <p className="text-sm text-muted-foreground">Total Numbers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success/10 p-2.5">
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">{campaign.successfulCalls}</p>
                  <p className="text-sm text-muted-foreground">Calls Received</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-destructive/10 p-2.5">
                  <PhoneOff className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">{campaign.completedCalls - campaign.successfulCalls}</p>
                  <p className="text-sm text-muted-foreground">Not Received</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">
                    {campaign.totalNumbers > 0
                      ? Math.round((campaign.successfulCalls / campaign.totalNumbers) * 100)
                      : 0}%
                  </p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Call Log</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Phone Number</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Summary</TableHead>
                  <TableHead>Time (NST)</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaignCalls.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                      No calls made yet. Campaign will start shortly.
                    </TableCell>
                  </TableRow>
                ) : (
                  campaignCalls.map((call) => (
                    <TableRow key={call.id}>
                      <TableCell className="font-mono">{call.phoneNumber}</TableCell>
                      <TableCell>{call.callerName}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            call.status === "received"
                              ? "border-success text-success"
                              : call.status === "voicemail"
                              ? "border-warning text-warning"
                              : "border-destructive text-destructive"
                          }
                        >
                          {call.status === "received" && <CheckCircle className="mr-1 h-3 w-3" />}
                          {call.status === "not_received" && <PhoneOff className="mr-1 h-3 w-3" />}
                          {call.status === "voicemail" && <Voicemail className="mr-1 h-3 w-3" />}
                          {call.status === "received"
                            ? "Received"
                            : call.status === "voicemail"
                            ? "Voicemail"
                            : "Not Received"}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDuration(call.duration)}</TableCell>
                      <TableCell className="max-w-xs truncate">
                        {call.summary || "–"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatTimeNST(call.timestamp)}
                      </TableCell>
                      <TableCell>
                        {call.recordingUrl && (
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Trust signal */}
        <p className="text-center text-xs text-muted-foreground">
          Calls are recorded for quality and compliance. Timestamps shown in Nepal Standard Time (NST).
        </p>
      </div>
    </AppLayout>
  );
}
