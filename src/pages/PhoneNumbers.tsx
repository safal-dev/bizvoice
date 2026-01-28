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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, Search, MoreHorizontal, Phone, Check, X } from "lucide-react";
import { mockPhoneRecords, formatDateNST } from "@/lib/mockData";
import { toast } from "sonner";

export default function PhoneNumbers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [sipUri, setSipUri] = useState("");
  const [sipUsername, setSipUsername] = useState("");
  const [sipPassword, setSipPassword] = useState("");
  const [testStatus, setTestStatus] = useState<"idle" | "testing" | "success" | "error">("idle");

  const filteredRecords = mockPhoneRecords.filter(
    (record) =>
      record.number.includes(searchQuery) ||
      record.assignedAgent?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTestConnection = () => {
    setTestStatus("testing");
    setTimeout(() => {
      setTestStatus("success");
      toast.success("SIP connection verified successfully.");
    }, 2000);
  };

  return (
    <AppLayout
      title="Phone Numbers"
      subtitle="Manage your phone numbers and SIP connections."
    >
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by number or agent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 sm:w-80"
            />
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Phone Number
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Phone Number</DialogTitle>
                <DialogDescription>
                  Purchase a new number or connect your existing SIP trunk.
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="buy" className="mt-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="buy">Buy a Number</TabsTrigger>
                  <TabsTrigger value="sip">Connect via SIP</TabsTrigger>
                </TabsList>

                <TabsContent value="buy" className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Country</Label>
                    <Select defaultValue="np">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="np">🇳🇵 Nepal (+977)</SelectItem>
                        <SelectItem value="in">🇮🇳 India (+91)</SelectItem>
                        <SelectItem value="us">🇺🇸 United States (+1)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Number Type</Label>
                    <Select defaultValue="mobile">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mobile">Mobile</SelectItem>
                        <SelectItem value="local">Local</SelectItem>
                        <SelectItem value="tollfree">Toll-Free</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="rounded-lg border p-4">
                    <p className="text-sm text-muted-foreground mb-3">Available Numbers</p>
                    <div className="space-y-2">
                      {["+977 9801234567", "+977 9802345678", "+977 9803456789"].map((num) => (
                        <div
                          key={num}
                          className="flex items-center justify-between rounded-md border p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                        >
                          <span className="font-mono text-sm">{num}</span>
                          <span className="text-sm text-muted-foreground">Rs. 500/mo</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full">Purchase Number</Button>
                </TabsContent>

                <TabsContent value="sip" className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="sip-uri">SIP URI</Label>
                    <Input
                      id="sip-uri"
                      placeholder="sip:user@provider.com"
                      value={sipUri}
                      onChange={(e) => setSipUri(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sip-username">Username</Label>
                    <Input
                      id="sip-username"
                      placeholder="Enter SIP username"
                      value={sipUsername}
                      onChange={(e) => setSipUsername(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sip-password">Password</Label>
                    <Input
                      id="sip-password"
                      type="password"
                      placeholder="Enter SIP password"
                      value={sipPassword}
                      onChange={(e) => setSipPassword(e.target.value)}
                    />
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleTestConnection}
                    disabled={testStatus === "testing"}
                  >
                    {testStatus === "testing" && "Testing Connection..."}
                    {testStatus === "idle" && "Test Connection"}
                    {testStatus === "success" && (
                      <>
                        <Check className="mr-2 h-4 w-4 text-success" />
                        Connection Verified
                      </>
                    )}
                    {testStatus === "error" && (
                      <>
                        <X className="mr-2 h-4 w-4 text-destructive" />
                        Connection Failed
                      </>
                    )}
                  </Button>

                  <Button className="w-full" disabled={testStatus !== "success"}>
                    Add SIP Number
                  </Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>

        {/* Phone Numbers Table */}
        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Phone Number</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Agent</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Phone className="h-8 w-8 text-muted-foreground" />
                      <p className="text-muted-foreground">No phone numbers found.</p>
                      <Button variant="outline" size="sm" onClick={() => setIsAddDialogOpen(true)}>
                        Add your first number
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-mono font-medium">
                      {record.number}
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        <span>🇳🇵</span>
                        <span>{record.country}</span>
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={record.type === "purchased" ? "default" : "secondary"}>
                        {record.type === "purchased" ? "Purchased" : "SIP"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          record.status === "active"
                            ? "border-success text-success"
                            : "border-muted-foreground text-muted-foreground"
                        }
                      >
                        <span
                          className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                            record.status === "active" ? "bg-success" : "bg-muted-foreground"
                          }`}
                        />
                        {record.status === "active" ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {record.assignedAgent ? (
                        <span className="text-primary hover:underline cursor-pointer">
                          {record.assignedAgent.name}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Unassigned</span>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDateNST(record.createdAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Reassign Agent</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Disconnect
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Trust signal */}
        <p className="text-center text-xs text-muted-foreground">
          Phone numbers are displayed clearly for your reference. All times in Nepal Standard Time (NST).
        </p>
      </div>
    </AppLayout>
  );
}
