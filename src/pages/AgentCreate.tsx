import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Play,
  Pause,
  Mic,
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

  // Agent state
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [selectedVoice, setSelectedVoice] = useState("");

  // Test call
  const [testFirstName, setTestFirstName] = useState("");
  const [testPhone, setTestPhone] = useState("");

  const handleNext = () => currentStep < 4 && setCurrentStep((s) => s + 1);
  const handleBack = () => currentStep > 1 && setCurrentStep((s) => s - 1);

  const handleActivate = () => {
    toast.success("Agent activated successfully");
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

  const handleTestAgent = async () => {
    if (!testFirstName || !testPhone) {
      toast.error("Please enter first name and phone number");
      return;
    }

    try {
      setIsTesting(true);

      await fetch(
        "https://shaara.onrender.com/webhook/90da1922-fb2f-4fbe-ab8f-901297ca068c",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            instruction: instructions,
            first_name: testFirstName,
            phone_number: testPhone,
          }),
        }
      );

      toast.success("📞 Test call started");
    } catch {
      toast.error("Failed to start test call");
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <AppLayout title="Create Agent" subtitle="Set up your AI voice agent">
      <div className="mx-auto max-w-3xl">
        {/* Progress */}
        <div className="mb-8 flex justify-between">
          {steps.map((step) => (
            <div key={step.id} className="text-center">
              <div
                className={cn(
                  "mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border-2",
                  currentStep >= step.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted text-muted-foreground"
                )}
              >
                {currentStep > step.id ? <Check /> : step.id}
              </div>
              <p className="text-sm font-medium">{step.title}</p>
            </div>
          ))}
        </div>

        <Card>
          <CardContent className="p-6">
            {/* STEP 1 — BASICS */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <Label>Agent Name</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Namaste Support"
                  />
                </div>

                <div>
                  <Label>Purpose</Label>
                  <RadioGroup value={purpose} onValueChange={setPurpose}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {agentPurposes.map((p) => (
                        <Label
                          key={p.id}
                          htmlFor={p.id}
                          className={cn(
                            "cursor-pointer rounded-lg border p-4 transition",
                            purpose === p.id
                              ? "border-primary bg-primary/5"
                              : "hover:border-muted-foreground"
                          )}
                        >
                          <RadioGroupItem
                            value={p.id}
                            id={p.id}
                            className="sr-only"
                          />
                          <p className="font-medium">{p.label}</p>
                          <p className="text-sm text-muted-foreground">
                            {p.description}
                          </p>
                        </Label>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* STEP 2 — INSTRUCTIONS */}
            {currentStep === 2 && (
              <div>
                <Label>Agent Instructions</Label>
                <Textarea
                  rows={12}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="font-mono"
                  placeholder="Greet user with Namaste..."
                />
              </div>
            )}

            {/* STEP 3 — VOICE */}
            {currentStep === 3 && (
              <RadioGroup
                value={selectedVoice}
                onValueChange={setSelectedVoice}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {voiceOptions.map((voice) => (
                    <Label
                      key={voice.id}
                      htmlFor={voice.id}
                      className={cn(
                        "cursor-pointer rounded-lg border p-4 transition",
                        selectedVoice === voice.id
                          ? "border-primary bg-primary/5"
                          : "hover:border-muted-foreground"
                      )}
                    >
                      <RadioGroupItem
                        value={voice.id}
                        id={voice.id}
                        className="sr-only"
                      />

                      <div className="flex items-center justify-between">
                        <span className="font-medium">{voice.name}</span>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlayVoice(voice.id);
                          }}
                        >
                          {isPlaying === voice.id ? <Pause /> : <Play />}
                        </Button>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {voice.description}
                      </p>
                    </Label>
                  ))}
                </div>
              </RadioGroup>
            )}

            {/* STEP 4 — TEST */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <Bot className="mx-auto mb-2 h-12 w-12 text-primary" />
                  <h3 className="text-lg font-semibold">Test Your Agent</h3>
                </div>

                <div className="space-y-4 rounded-lg border p-6">
                  <div>
                    <Label>First Name</Label>
                    <Input
                      value={testFirstName}
                      onChange={(e) => setTestFirstName(e.target.value)}
                      placeholder="Ramesh"
                    />
                  </div>

                  <div>
                    <Label>Phone Number</Label>
                    <Input
                      value={testPhone}
                      onChange={(e) => setTestPhone(e.target.value)}
                      placeholder="+9779812345678"
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleTestAgent}
                    disabled={isTesting}
                  >
                    <Mic className="mr-2 h-5 w-5" />
                    {isTesting ? "Calling..." : "Start Test Call"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* NAVIGATION */}
        <div className="mt-6 flex justify-between">
          <Button variant="ghost" onClick={handleBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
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
    </AppLayout>
  );
}
