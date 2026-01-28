import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  Download,
  FileSpreadsheet,
  Bot,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { mockAgents, formatDateTimeNST } from "@/lib/mockData";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Details", description: "Campaign info" },
  { id: 2, title: "Agent", description: "Select agent" },
  { id: 3, title: "Numbers", description: "Upload list" },
  { id: 4, title: "Review", description: "Launch" },
];

const sampleNumbers = [
  { number: "+977 9841567890", name: "Suman Shrestha", valid: true },
  { number: "+977 9807123456", name: "Ramesh Adhikari", valid: true },
  { number: "+977 9851234567", name: "Prakash Thapa", valid: true },
  { number: "+977 985111", name: "Invalid Number", valid: false },
  { number: "+977 9862345678", name: "Nabin Koirala", valid: true },
];

export default function CampaignCreate() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [scheduleType, setScheduleType] = useState<"now" | "later">("now");
  const [selectedAgent, setSelectedAgent] = useState("");
  const [uploadedNumbers, setUploadedNumbers] = useState<typeof sampleNumbers | null>(null);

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

  const handleSaveDraft = () => {
    toast.success("Campaign saved as draft.");
    navigate("/campaigns");
  };

  const handleStartCampaign = () => {
    toast.success("Campaign started successfully. Calls will begin shortly.");
    navigate("/campaigns");
  };

  const handleFileUpload = () => {
    // Simulate file upload
    setTimeout(() => {
      setUploadedNumbers(sampleNumbers);
      toast.success("File uploaded and validated.");
    }, 1000);
  };

  const validNumbers = uploadedNumbers?.filter((n) => n.valid).length || 0;
  const invalidNumbers = uploadedNumbers?.filter((n) => !n.valid).length || 0;
  const selectedAgentData = mockAgents.find((a) => a.id === selectedAgent);

  return (
    <AppLayout title="Create Campaign" subtitle="Set up an outbound calling campaign.">
      <div className="mx-auto max-w-3xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
                      currentStep > step.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : currentStep === step.id
                        ? "border-primary text-primary"
                        : "border-muted text-muted-foreground"
                    )}
                  >
                    {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={cn(
                      "text-sm font-medium",
                      currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground hidden sm:block">
                      {step.description}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "mx-4 h-0.5 w-16 sm:w-24",
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardContent className="p-6">
            {/* Step 1: Details */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Campaign Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., School Fee Reminder – Magh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of this campaign..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="space-y-3">
                  <Label>When to Start</Label>
                  <RadioGroup value={scheduleType} onValueChange={(v) => setScheduleType(v as "now" | "later")}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <RadioGroupItem value="now" id="now" className="peer sr-only" />
                        <Label
                          htmlFor="now"
                          className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-muted p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent transition-colors"
                        >
                          <Clock className="h-5 w-5 text-primary" />
                          <div>
                            <span className="font-medium">Start Now</span>
                            <p className="text-sm text-muted-foreground">Begin calls immediately after launch</p>
                          </div>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="later" id="later" className="peer sr-only" />
                        <Label
                          htmlFor="later"
                          className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-muted p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent transition-colors"
                        >
                          <Calendar className="h-5 w-5 text-primary" />
                          <div>
                            <span className="font-medium">Schedule for Later</span>
                            <p className="text-sm text-muted-foreground">Choose date and time (NST)</p>
                          </div>
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {scheduleType === "later" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>Time (NST)</Label>
                      <Input type="time" />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Select Agent */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Choose which AI agent will make calls for this campaign.
                </p>

                <RadioGroup value={selectedAgent} onValueChange={setSelectedAgent}>
                  <div className="grid gap-3">
                    {mockAgents.filter((a) => a.status === "active").map((agent) => (
                      <div key={agent.id}>
                        <RadioGroupItem value={agent.id} id={agent.id} className="peer sr-only" />
                        <Label
                          htmlFor={agent.id}
                          className="flex cursor-pointer items-center gap-4 rounded-lg border-2 border-muted p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent transition-colors"
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Bot className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{agent.name}</span>
                              <Badge variant="secondary" className="text-xs capitalize">
                                {agent.purpose}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              {agent.voice.name}
                            </p>
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>

                <Button variant="link" className="px-0 text-primary" onClick={() => navigate("/agents/new")}>
                  + Create a new agent
                </Button>
              </div>
            )}

            {/* Step 3: Upload Numbers */}
            {currentStep === 3 && (
              <div className="space-y-6">
                {!uploadedNumbers ? (
                  <>
                    <div
                      className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={handleFileUpload}
                    >
                      <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
                      <h3 className="font-medium mb-1">Upload Phone Numbers</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Drag and drop a CSV file, or click to browse
                      </p>
                      <Button variant="outline" size="sm">
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Select CSV File
                      </Button>
                    </div>

                    <div className="rounded-lg bg-muted/50 p-4">
                      <h4 className="font-medium mb-2">File Format</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Your CSV should include columns for phone number and name (optional).
                      </p>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download Template
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-4 p-4 rounded-lg border bg-muted/30">
                      <FileSpreadsheet className="h-8 w-8 text-primary" />
                      <div className="flex-1">
                        <p className="font-medium">numbers.csv</p>
                        <p className="text-sm text-muted-foreground">
                          {uploadedNumbers.length} numbers uploaded
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setUploadedNumbers(null)}>
                        Replace
                      </Button>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex items-center gap-2 text-success">
                        <CheckCircle className="h-5 w-5" />
                        <span>{validNumbers} valid numbers</span>
                      </div>
                      {invalidNumbers > 0 && (
                        <div className="flex items-center gap-2 text-destructive">
                          <AlertCircle className="h-5 w-5" />
                          <span>{invalidNumbers} invalid numbers</span>
                        </div>
                      )}
                    </div>

                    <div className="rounded-lg border">
                      <div className="p-3 border-b bg-muted/50">
                        <p className="text-sm font-medium">Preview</p>
                      </div>
                      <div className="divide-y">
                        {uploadedNumbers.map((item, index) => (
                          <div key={index} className="flex items-center gap-3 p-3">
                            {item.valid ? (
                              <CheckCircle className="h-4 w-4 text-success" />
                            ) : (
                              <AlertCircle className="h-4 w-4 text-destructive" />
                            )}
                            <span className="font-mono text-sm">{item.number}</span>
                            <span className="text-sm text-muted-foreground">{item.name}</span>
                            {!item.valid && (
                              <Badge variant="destructive" className="ml-auto text-xs">
                                Invalid format
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="rounded-lg border p-6">
                  <h3 className="font-semibold mb-4">Campaign Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Campaign Name</span>
                      <span className="font-medium">{name || "Untitled Campaign"}</span>
                    </div>
                    
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-medium">
                        {scheduleType === "now" ? "Start immediately" : "Scheduled"}
                      </span>
                    </div>
                    
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Agent</span>
                      <span className="font-medium">{selectedAgentData?.name || "Not selected"}</span>
                    </div>
                    
                    <div className="flex justify-between py-2 border-b">
                      <span className="text-muted-foreground">Total Numbers</span>
                      <span className="font-medium">{validNumbers}</span>
                    </div>
                    
                    <div className="flex justify-between py-2">
                      <span className="text-muted-foreground">Estimated Duration</span>
                      <span className="font-medium">~{Math.ceil(validNumbers * 1.5)} minutes</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-accent/50 p-4 text-sm">
                  <p className="text-accent-foreground">
                    <strong>Ready to launch:</strong> Your campaign will call {validNumbers} numbers using the {selectedAgentData?.name} agent. All calls will be recorded for quality and compliance.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={currentStep === 1 ? () => navigate("/campaigns") : handleBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {currentStep === 1 ? "Cancel" : "Back"}
          </Button>

          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save as Draft
            </Button>
            {currentStep < 4 ? (
              <Button onClick={handleNext}>
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleStartCampaign}>
                <Check className="mr-2 h-4 w-4" />
                {scheduleType === "now" ? "Start Campaign" : "Schedule Campaign"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
