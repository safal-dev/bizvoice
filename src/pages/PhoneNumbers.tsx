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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Plus,
  Search,
  MoreHorizontal,
  Phone,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  mockPhoneNumbers,
  getCountryFlag,
  formatDate,
  countries,
  availableNumbers,
} from "@/lib/mock-data";

const PhoneNumbers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("US");

  const filteredNumbers = mockPhoneNumbers.filter(
    (num) =>
      num.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      num.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      num.assignedAgentName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <AppHeader
        title="Phone Numbers"
        subtitle="Manage your phone numbers and SIP connections"
      />

      <div className="flex-1 space-y-6 p-6">
        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 sm:w-80"
            />
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Phone Number
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <DialogTitle>Add Phone Number</DialogTitle>
                <DialogDescription>
                  Purchase a new number or connect via SIP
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
                    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        {countries.map((country) => (
                          <SelectItem key={country.code} value={country.code}>
                            <span className="flex items-center gap-2">
                              <span>{country.flag}</span>
                              <span>{country.name}</span>
                              <span className="text-muted-foreground">
                                ({country.prefix})
                              </span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Number Type</Label>
                    <Select defaultValue="local">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        <SelectItem value="local">Local</SelectItem>
                        <SelectItem value="toll-free">Toll-Free</SelectItem>
                        <SelectItem value="mobile">Mobile</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Available Numbers</Label>
                    <div className="max-h-48 space-y-2 overflow-auto rounded-lg border border-border p-2">
                      {availableNumbers.map((num) => (
                        <div
                          key={num.number}
                          className="flex cursor-pointer items-center justify-between rounded-md p-2 hover:bg-muted"
                        >
                          <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-sm">{num.number}</span>
                            <Badge variant="secondary" className="text-xs">
                              {num.type}
                            </Badge>
                          </div>
                          <span className="text-sm font-medium text-primary">
                            ${num.price.toFixed(2)}/mo
                          </span>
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
                      placeholder="sip:username@provider.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sip-username">Username</Label>
                    <Input id="sip-username" placeholder="Enter username" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sip-password">Password</Label>
                    <Input
                      id="sip-password"
                      type="password"
                      placeholder="Enter password"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      Test Connection
                    </Button>
                    <Button className="flex-1">Connect</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>

        {/* Phone Numbers Table */}
        <div className="rounded-lg border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Phone Number</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Agent</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNumbers.map((number) => (
                <TableRow key={number.id}>
                  <TableCell className="font-mono font-medium">
                    {number.number}
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2">
                      <span>{getCountryFlag(number.countryCode)}</span>
                      <span>{number.country}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={number.type === "purchased" ? "default" : "secondary"}
                    >
                      {number.type === "purchased" ? "Purchased" : "SIP"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5">
                      {number.status === "active" ? (
                        <>
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-success">Active</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Inactive</span>
                        </>
                      )}
                    </span>
                  </TableCell>
                  <TableCell>
                    {number.assignedAgentName ? (
                      <span className="text-primary">{number.assignedAgentName}</span>
                    ) : (
                      <span className="text-muted-foreground">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(number.createdAt)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover">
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
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default PhoneNumbers;
