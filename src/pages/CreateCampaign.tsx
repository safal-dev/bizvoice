import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Upload,
  Download,
  Bot,
  FileText,
  AlertCircle,
  CheckCircle,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockAgents } from "@/lib/mock-data";

const steps = [
  { id: 1, name: "Details", description: "Campaign info" },
  { id: 2, name: "Agent", description: "Select agent" },
  { id: 3, name: "Numbers", description: "Upload list" },
  { id: 4, name: "Review", description: "Launch campaign" },
];

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [scheduleType, setScheduleType] = useState("now");
  const [uploadedNumbers, setUploadedNumbers] = useState<string[]>([]);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Simulate file upload
  const handleFileUpload = () => {
    setUploadedNumbers([
      "+1 (555) 123-4567",
      "+1 (555) 234-5678",
      "+1 (555) 345-6789",
      "+1 (555) 456-7890",
      "+1 (555) 567-8901",
    ]);
  };

  const activeAgents = mockAgents.filter((a) => a.status === "active");
  const selectedAgentData = mockAgents.find((a) => a.id === selectedAgent);

  return (
    <div className="flex flex-col">
      <AppHeader title="Create Campaign" subtitle="Set up a new outbound campaign" />

      <div className="flex-1 p-6">
        <div className="mx-auto max-w-3xl">
          {/* Progress Steps */}
          <nav className="mb-8">
            <ol className="flex items-center justify-between">
              {steps.map((step, index) => (
                <li key={step.id} className="flex items-center">
                  <div className="flex items-center">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 font-medium transition-colors",
                        currentStep === step.id
                          ? "border-primary bg-primary text-primary-foreground"
                          : currentStep > step.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground"
                      )}
                    >
                      {currentStep > step.id ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        step.id
                      )}
                    </div>
                    <div className="ml-3 hidden sm:block">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          currentStep >= step.id
                            ? "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {step.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "mx-4 h-0.5 w-12 sm:w-20",
                        currentStep > step.id ? "bg-primary" : "bg-border"
                      )}
                    />
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Step Content */}
          <Card>
            {/* Step 1: Details */}
            {currentStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle>Campaign Details</CardTitle>
                  <CardDescription>
                    Name your campaign and set scheduling options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Campaign Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Q1 Sales Outreach, Customer Survey"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of this campaign's purpose"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Schedule</Label>
                    <RadioGroup
                      value={scheduleType}
                      onValueChange={setScheduleType}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                        <RadioGroupItem value="now" id="now" />
                        <Label htmlFor="now" className="flex-1 cursor-pointer">
                          <div className="font-medium">Start Immediately</div>
                          <div className="text-sm text-muted-foreground">
                            Begin calling as soon as the campaign is created
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                        <RadioGroupItem value="scheduled" id="scheduled" />
                        <Label htmlFor="scheduled" className="flex-1 cursor-pointer">
                          <div className="font-medium">Schedule for Later</div>
                          <div className="text-sm text-muted-foreground">
                            Choose a specific date and time to start
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>

                    {scheduleType === "scheduled" && (
                      <div className="mt-4 flex gap-4">
                        <div className="flex-1 space-y-2">
                          <Label htmlFor="date">Date</Label>
                          <Input type="date" id="date" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <Label htmlFor="time">Time</Label>
                          <Input type="time" id="time" />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </>
            )}

            {/* Step 2: Select Agent */}
            {currentStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle>Select Agent</CardTitle>
                  <CardDescription>
                    Choose the AI agent that will handle these calls
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeAgents.map((agent) => (
                      <div
                        key={agent.id}
                        onClick={() => setSelectedAgent(agent.id)}
                        className={cn(
                          "cursor-pointer rounded-lg border-2 p-4 transition-all",
                          selectedAgent === agent.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                              <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{agent.name}</p>
                              <p className="text-xs text-muted-foreground">
                                Voice: {agent.voiceName}
                              </p>
                            </div>
                          </div>
                          {selectedAgent === agent.id && (
                            <Check className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                          {agent.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {activeAgents.length === 0 && (
                    <div className="flex flex-col items-center py-8 text-center">
                      <Bot className="h-12 w-12 text-muted-foreground" />
                      <p className="mt-4 font-medium">No active agents</p>
                      <p className="text-sm text-muted-foreground">
                        Create and activate an agent first
                      </p>
                      <Button
                        variant="outline"
                        className="mt-4"
                        onClick={() => navigate("/agents/new")}
                      >
                        Create Agent
                      </Button>
                    </div>
                  )}
                </CardContent>
              </>
            )}

            {/* Step 3: Upload Numbers */}
            {currentStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle>Upload Phone Numbers</CardTitle>
                  <CardDescription>
                    Import your list of phone numbers to call
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Upload Zone */}
                  <div
                    onClick={handleFileUpload}
                    className="cursor-pointer rounded-lg border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary hover:bg-muted/50"
                  >
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-sm font-medium">
                      Drop your CSV file here, or click to browse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      CSV file with phone numbers in the first column
                    </p>
                  </div>

                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Template
                  </Button>

                  {/* Preview Table */}
                  {uploadedNumbers.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">
                          Preview ({uploadedNumbers.length} numbers)
                        </p>
                        <Badge variant="secondary" className="gap-1">
                          <CheckCircle className="h-3 w-3 text-success" />
                          All valid
                        </Badge>
                      </div>
                      <div className="max-h-48 overflow-auto rounded-lg border border-border">
                        <table className="w-full text-sm">
                          <thead className="bg-muted/50">
                            <tr>
                              <th className="px-4 py-2 text-left font-medium">
                                Phone Number
                              </th>
                              <th className="px-4 py-2 text-left font-medium">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {uploadedNumbers.map((number, index) => (
                              <tr key={index} className="border-t border-border">
                                <td className="px-4 py-2 font-mono">{number}</td>
                                <td className="px-4 py-2">
                                  <span className="flex items-center gap-1 text-success">
                                    <CheckCircle className="h-4 w-4" />
                                    Valid
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </CardContent>
              </>
            )}

            {/* Step 4: Review & Launch */}
            {currentStep === 4 && (
              <>
                <CardHeader>
                  <CardTitle>Review & Launch</CardTitle>
                  <CardDescription>
                    Review your campaign settings before launching
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Campaign Summary */}
                  <div className="rounded-lg border border-border p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Campaign Name</p>
                        <p className="font-medium">Q1 Sales Outreach</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Bot className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Agent</p>
                        <p className="font-medium">
                          {selectedAgentData?.name || "Sales Pro"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Schedule</p>
                        <p className="font-medium">
                          {scheduleType === "now"
                            ? "Start Immediately"
                            : "Scheduled for later"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Numbers Summary */}
                  <div className="rounded-lg bg-muted/50 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold">
                          {uploadedNumbers.length || 5}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Phone numbers to call
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-medium">~15 min</p>
                        <p className="text-sm text-muted-foreground">
                          Estimated duration
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Warning */}
                  <div className="flex gap-3 rounded-lg border border-warning/50 bg-warning/10 p-4">
                    <AlertCircle className="h-5 w-5 text-warning shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium">Before you launch</p>
                      <p className="text-muted-foreground">
                        Make sure you've tested your agent and verified the phone
                        numbers are correct. Calls cannot be undone.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </>
            )}
          </Card>

          {/* Navigation Footer */}
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate("/campaigns")}>
                Save as Draft
              </Button>
              {currentStep < 4 ? (
                <Button onClick={handleNext}>
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={() => navigate("/campaigns")}>
                  {scheduleType === "now" ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Start Campaign
                    </>
                  ) : (
                    <>
                      <Calendar className="mr-2 h-4 w-4" />
                      Schedule Campaign
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
