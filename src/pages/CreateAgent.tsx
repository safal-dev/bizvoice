import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppHeader } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Play,
  Pause,
  Mic,
  Phone,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockVoices } from "@/lib/mock-data";

const steps = [
  { id: 1, name: "Basics", description: "Agent name & purpose" },
  { id: 2, name: "Instructions", description: "Context & behavior" },
  { id: 3, name: "Voice", description: "Select voice" },
  { id: 4, name: "Test", description: "Try your agent" },
];

const CreateAgent = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);
  const [isTestRunning, setIsTestRunning] = useState(false);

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

  return (
    <div className="flex flex-col">
      <AppHeader title="Create Agent" subtitle="Build a new AI voice agent" />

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
            {/* Step 1: Basics */}
            {currentStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle>Agent Basics</CardTitle>
                  <CardDescription>
                    Give your agent a name and define its purpose
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Agent Name</Label>
                    <Input id="name" placeholder="e.g., Sales Assistant, Support Bot" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="purpose">Purpose</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select purpose" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="support">Support</SelectItem>
                        <SelectItem value="reminder">Reminder</SelectItem>
                        <SelectItem value="survey">Survey</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Brief Description</Label>
                    <Input
                      id="description"
                      placeholder="What does this agent do?"
                    />
                  </div>
                </CardContent>
              </>
            )}

            {/* Step 2: Instructions */}
            {currentStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle>Context & Instructions</CardTitle>
                  <CardDescription>
                    Tell the agent how to behave and what to say
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 lg:grid-cols-3">
                    <div className="space-y-2 lg:col-span-2">
                      <Label htmlFor="instructions">Agent Instructions</Label>
                      <Textarea
                        id="instructions"
                        placeholder="You are a friendly sales assistant for Acme Corp. Your goal is to qualify leads and schedule demos.

When speaking with prospects:
- Introduce yourself warmly
- Ask about their current challenges
- Explain how our product can help
- Offer to schedule a demo

Always be polite and professional. Never discuss competitor products negatively."
                        className="min-h-[300px] font-mono text-sm"
                      />
                      <p className="text-xs text-muted-foreground">
                        0 / 4000 characters
                      </p>
                    </div>

                    <div className="space-y-4 rounded-lg bg-muted/50 p-4">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Lightbulb className="h-4 w-4 text-primary" />
                        Tips
                      </div>
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex gap-2">
                          <span className="font-medium text-foreground">•</span>
                          Define the agent's personality and tone
                        </li>
                        <li className="flex gap-2">
                          <span className="font-medium text-foreground">•</span>
                          Specify what topics to discuss and avoid
                        </li>
                        <li className="flex gap-2">
                          <span className="font-medium text-foreground">•</span>
                          Set clear conversation goals
                        </li>
                        <li className="flex gap-2">
                          <span className="font-medium text-foreground">•</span>
                          Include example phrases and responses
                        </li>
                        <li className="flex gap-2">
                          <span className="font-medium text-foreground">•</span>
                          Define how to handle objections
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </>
            )}

            {/* Step 3: Voice Selection */}
            {currentStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle>Voice Selection</CardTitle>
                  <CardDescription>
                    Choose a voice for your AI agent
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {mockVoices.map((voice) => (
                      <div
                        key={voice.id}
                        onClick={() => setSelectedVoice(voice.id)}
                        className={cn(
                          "cursor-pointer rounded-lg border-2 p-4 transition-all",
                          selectedVoice === voice.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                              <Mic className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="font-medium">{voice.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {voice.accent}
                              </p>
                            </div>
                          </div>
                          {selectedVoice === voice.id && (
                            <Check className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">
                            {voice.gender}
                          </Badge>
                          <Button variant="ghost" size="sm" className="ml-auto h-7">
                            <Play className="mr-1 h-3 w-3" />
                            Preview
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </>
            )}

            {/* Step 4: Test Agent */}
            {currentStep === 4 && (
              <>
                <CardHeader>
                  <CardTitle>Test Your Agent</CardTitle>
                  <CardDescription>
                    Try a simulated call to test your agent's behavior
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center py-8">
                    <div
                      className={cn(
                        "flex h-24 w-24 items-center justify-center rounded-full transition-all",
                        isTestRunning
                          ? "bg-destructive animate-pulse"
                          : "bg-primary"
                      )}
                    >
                      {isTestRunning ? (
                        <Pause className="h-10 w-10 text-white" />
                      ) : (
                        <Phone className="h-10 w-10 text-white" />
                      )}
                    </div>

                    <Button
                      size="lg"
                      variant={isTestRunning ? "destructive" : "default"}
                      className="mt-6"
                      onClick={() => setIsTestRunning(!isTestRunning)}
                    >
                      {isTestRunning ? "End Test Call" : "Start Test Call"}
                    </Button>

                    <p className="mt-4 text-sm text-muted-foreground">
                      {isTestRunning
                        ? "Test call in progress... Speak to interact with your agent"
                        : "Click to start a simulated test call"}
                    </p>

                    {/* Transcript Area */}
                    <div className="mt-8 w-full max-w-lg rounded-lg border border-border bg-muted/30 p-4">
                      <p className="text-sm font-medium">Transcript</p>
                      <div className="mt-3 min-h-[150px] text-sm text-muted-foreground">
                        {isTestRunning ? (
                          <p className="italic">Listening...</p>
                        ) : (
                          <p>Transcript will appear here during the test call.</p>
                        )}
                      </div>
                    </div>

                    {/* Suggestions */}
                    <div className="mt-6 w-full max-w-lg">
                      <p className="text-sm font-medium">Try saying:</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {[
                          "Hello, who is this?",
                          "Tell me about your product",
                          "What's the pricing?",
                          "I'm not interested",
                        ].map((suggestion) => (
                          <Badge
                            key={suggestion}
                            variant="outline"
                            className="cursor-pointer hover:bg-muted"
                          >
                            "{suggestion}"
                          </Badge>
                        ))}
                      </div>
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
              <Button variant="outline" onClick={() => navigate("/agents")}>
                Save as Draft
              </Button>
              {currentStep < 4 ? (
                <Button onClick={handleNext}>
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={() => navigate("/agents")}>
                  <Check className="mr-2 h-4 w-4" />
                  Activate Agent
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAgent;
