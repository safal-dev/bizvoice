import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Play,
  Pause,
  Mic,
  MessageSquare,
  Bot,
} from "lucide-react";
import { voiceOptions, agentPurposes } from "@/lib/mockData";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Basics", description: "Name and purpose" },
  { id: 2, title: "Instructions", description: "Define behavior" },
  { id: 3, title: "Voice", description: "Select voice" },
  { id: 4, title: "Test", description: "Try your agent" },
];

export default function AgentCreate() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [selectedVoice, setSelectedVoice] = useState("");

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
    toast.success("Agent saved as draft.");
    navigate("/agents");
  };

  const handleActivate = () => {
    toast.success("Agent activated successfully. Ready to receive calls.");
    navigate("/agents");
  };

  const handlePlayVoice = (voiceId: string) => {
    if (isPlaying === voiceId) {
      setIsPlaying(null);
    } else {
      setIsPlaying(voiceId);
      setTimeout(() => setIsPlaying(null), 3000);
    }
  };

  const handleTestAgent = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      toast.success("Test call completed successfully.");
    }, 5000);
  };

  return (
    <AppLayout title="Create Agent" subtitle="Set up your AI voice agent step by step.">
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
            {/* Step 1: Basics */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Agent Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Namaste Support"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Purpose</Label>
                  <RadioGroup value={purpose} onValueChange={setPurpose}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {agentPurposes.map((p) => (
                        <div key={p.id}>
                          <RadioGroupItem
                            value={p.id}
                            id={p.id}
                            className="peer sr-only"
                          />
                          <Label
                            htmlFor={p.id}
                            className="flex cursor-pointer flex-col rounded-lg border-2 border-muted p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent transition-colors"
                          >
                            <span className="font-medium">{p.label}</span>
                            <span className="text-sm text-muted-foreground mt-1">
                              {p.description}
                            </span>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Brief Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="What will this agent help with?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Instructions */}
            {currentStep === 2 && (
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="instructions">Agent Instructions</Label>
                    <Textarea
                      id="instructions"
                      placeholder="Tell the agent how to behave, what to say, and what to avoid..."
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      rows={12}
                      className="font-mono text-sm"
                    />
                    <p className="text-xs text-muted-foreground text-right">
                      {instructions.length} characters
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Card className="bg-muted/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Tips for great instructions</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-3">
                      <p>
                        <strong className="text-foreground">Be specific:</strong> Define the agent's personality and tone.
                      </p>
                      <p>
                        <strong className="text-foreground">Set boundaries:</strong> Specify what topics to avoid.
                      </p>
                      <p>
                        <strong className="text-foreground">Add context:</strong> Include relevant business details.
                      </p>
                      <p>
                        <strong className="text-foreground">Be polite:</strong> Nepali callers appreciate respectful language.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Example</CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-muted-foreground font-mono">
                      "Greet the customer with Namaste. Be polite and patient. Listen to their concerns before responding. Always thank them for their time."
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Step 3: Voice */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Choose a voice that matches your agent's purpose and audience.
                </p>

                <RadioGroup value={selectedVoice} onValueChange={setSelectedVoice}>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {voiceOptions.map((voice) => (
                      <div key={voice.id}>
                        <RadioGroupItem
                          value={voice.id}
                          id={voice.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={voice.id}
                          className="flex cursor-pointer flex-col rounded-lg border-2 border-muted p-4 hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-accent transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{voice.name}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.preventDefault();
                                handlePlayVoice(voice.id);
                              }}
                            >
                              {isPlaying === voice.id ? (
                                <Pause className="h-4 w-4" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                          <div className="flex gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {voice.gender}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {voice.tone}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {voice.description}
                          </p>
                          {isPlaying === voice.id && (
                            <div className="mt-3 flex items-center gap-1">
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
                          )}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 4: Test */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Bot className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Test Your Agent</h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Start a test call to hear how your agent sounds and responds. This helps ensure everything works correctly before going live.
                  </p>
                </div>

                <div className="rounded-lg border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">Test Call Simulator</h4>
                    <Badge variant="outline">
                      {isTesting ? "In Progress" : "Ready"}
                    </Badge>
                  </div>

                  {isTesting ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <div className="h-8 w-8 rounded-full bg-primary animate-pulse" />
                        <div className="flex-1">
                          <p className="text-sm">Agent is speaking...</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(30)].map((_, i) => (
                              <div
                                key={i}
                                className="w-0.5 bg-primary rounded-full animate-pulse"
                                style={{
                                  height: `${Math.random() * 16 + 4}px`,
                                  animationDelay: `${i * 30}ms`,
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg border">
                        <p className="text-xs text-muted-foreground mb-2">Live Transcript</p>
                        <p className="text-sm">
                          "Namaste, I am calling regarding your pending payment. How may I assist you today?"
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <Button onClick={handleTestAgent} size="lg">
                        <Mic className="mr-2 h-5 w-5" />
                        Start Test Call
                      </Button>
                      <p className="text-xs text-muted-foreground mt-3">
                        Try saying: "I have a question about my payment."
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={currentStep === 1 ? () => navigate("/agents") : handleBack}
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
              <Button onClick={handleActivate}>
                <Check className="mr-2 h-4 w-4" />
                Activate Agent
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
