import { useState } from "react";
import { AppLayout } from "@/components/layout";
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
  Pause,
  Download,
  FileText,
  PlayCircle,
  CheckCircle,
  PhoneOff,
  Voicemail,
} from "lucide-react";
import { mockCallLogs, formatDateNST, formatTimeNST, formatDuration } from "@/lib/mockData";

export default function Recordings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredRecordings = mockCallLogs.filter((call) => {
    const matchesSearch =
      call.phoneNumber.includes(searchQuery) ||
      call.callerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || call.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handlePlay = (id: string) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
      // Simulate playback ending
      setTimeout(() => setPlayingId(null), 5000);
    }
  };

  return (
    <AppLayout
      title="Recordings"
      subtitle="Listen to and review all call recordings."
    >
      <div className="space-y-6">
        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by phone, name, or campaign..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="received">Received</SelectItem>
              <SelectItem value="not_received">Not Received</SelectItem>
              <SelectItem value="voicemail">Voicemail</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Recordings Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Phone Number</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time (NST)</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecordings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <PlayCircle className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No recordings found.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredRecordings.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell>
                      {call.recordingUrl ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handlePlay(call.id)}
                        >
                          {playingId === call.id ? (
                            <Pause className="h-4 w-4 text-primary" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                      ) : (
                        <span className="w-8 h-8 flex items-center justify-center text-muted-foreground">
                          –
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="font-mono">{call.phoneNumber}</TableCell>
                    <TableCell>{call.callerName}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {call.campaign.name}
                    </TableCell>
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
                    <TableCell className="text-muted-foreground">
                      {formatDateNST(call.timestamp)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatTimeNST(call.timestamp)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {call.recordingUrl && (
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                        {call.summary && (
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <FileText className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Playback indicator */}
        {playingId && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-card border rounded-lg shadow-lg p-4 flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPlayingId(null)}
            >
              <Pause className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-1">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 20 + 8}px`,
                    animationDelay: `${i * 50}ms`,
                  }}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">Playing recording...</span>
          </div>
        )}

        {/* Trust signal */}
        <p className="text-center text-xs text-muted-foreground">
          Calls are recorded for quality and compliance. All timestamps in Nepal Standard Time (NST).
        </p>
      </div>
    </AppLayout>
  );
}
