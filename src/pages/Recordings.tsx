import { useState } from "react";
import { AppHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Play,
  Download,
  CheckCircle,
  XCircle,
  Voicemail,
  Phone,
} from "lucide-react";
import { mockCalls, mockCampaigns, formatDuration, formatDate } from "@/lib/mock-data";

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

const Recordings = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [campaignFilter, setCampaignFilter] = useState("all");

  // Filter to only calls with recordings
  const recordingsOnly = mockCalls.filter((call) => call.recordingUrl);

  const filteredRecordings = recordingsOnly.filter((call) => {
    const matchesSearch = call.phoneNumber
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCampaign =
      campaignFilter === "all" || call.campaignId === campaignFilter;
    return matchesSearch && matchesCampaign;
  });

  const getCampaignName = (campaignId: string) => {
    const campaign = mockCampaigns.find((c) => c.id === campaignId);
    return campaign?.name || "Unknown Campaign";
  };

  return (
    <div className="flex flex-col">
      <AppHeader
        title="Recordings"
        subtitle="Listen to and download call recordings"
      />

      <div className="flex-1 space-y-6 p-6">
        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by phone number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 sm:w-64"
            />
          </div>

          <Select value={campaignFilter} onValueChange={setCampaignFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Campaign" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All Campaigns</SelectItem>
              {mockCampaigns.map((campaign) => (
                <SelectItem key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Recordings Table */}
        <div className="rounded-lg border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Phone Number</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecordings.map((call) => (
                <TableRow key={call.id}>
                  <TableCell className="font-mono">{call.phoneNumber}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {getCampaignName(call.campaignId)}
                    </Badge>
                  </TableCell>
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
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredRecordings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <Play className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-lg font-medium">No recordings found</p>
              <p className="text-sm text-muted-foreground">
                {searchQuery || campaignFilter !== "all"
                  ? "Try adjusting your filters"
                  : "Recordings will appear here after calls are made"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recordings;
