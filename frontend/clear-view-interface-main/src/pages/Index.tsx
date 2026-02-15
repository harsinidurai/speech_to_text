import { useState, useEffect } from "react";
import { MicrophoneButton } from "@/components/MicrophoneButton";
import { OutputDisplay } from "@/components/OutputDisplay";
import { AudioWaveform, Lightbulb, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { postSpeech, postTrigger, getHealth } from "@/lib/api";

const Index = () => {
  const [transcription, setTranscription] = useState<string>("");
  const [emergency, setEmergency] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [arduinoConnected, setArduinoConnected] = useState<boolean | null>(null);
  const [triggerError, setTriggerError] = useState<string | null>(null);

  useEffect(() => {
    getHealth()
      .then((d) => setArduinoConnected(d.arduino))
      .catch(() => setArduinoConnected(false));
  }, []);

  const handleSpeak = async (): Promise<void> => {
    setIsProcessing(true);
    setEmergency(false);
    setTranscription("");
    try {
      const data = await postSpeech();
      setTranscription(data.text);
      setEmergency(data.emergency);
    } catch (err) {
      setTranscription("");
      setEmergency(false);
      const msg = err instanceof Error ? err.message : "Recording failed";
      setTranscription(`Error: ${msg}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTrigger = async (
    cmd: "LED_ON" | "LED_OFF" | "BUZZER_ON" | "BUZZER_OFF"
  ) => {
    setTriggerError(null);
    try {
      await postTrigger(cmd);
    } catch (err) {
      setTriggerError(err instanceof Error ? err.message : "Trigger failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <header className="text-center mb-12 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-6 shadow-[var(--shadow-button)]">
          <AudioWaveform className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
          ClearView
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Assistive voice recognition with emergency detection. Tap Speak and say
          a phrase.
        </p>
        {arduinoConnected !== null && (
          <p className="mt-2 text-sm text-muted-foreground">
            Arduino: {arduinoConnected ? "Connected" : "Disconnected"}
          </p>
        )}
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center gap-8 w-full max-w-2xl">
        <div className="animate-fade-in-up [animation-delay:0.2s] opacity-0">
          <MicrophoneButton onRecord={handleSpeak} isProcessing={isProcessing} />
        </div>

        <p className="text-sm text-muted-foreground animate-fade-in-up [animation-delay:0.3s] opacity-0">
          {isProcessing ? "Listening..." : "Tap to speak"}
        </p>

        <div className="w-full animate-fade-in-up [animation-delay:0.4s] opacity-0">
          <OutputDisplay
            transcription={transcription}
            emergency={emergency}
            isProcessing={isProcessing}
          />
        </div>

        {/* Hardware Test Buttons */}
        <div className="w-full max-w-lg flex flex-col gap-4 p-6 rounded-2xl bg-card shadow-[var(--shadow-card)] border border-border/50 animate-fade-in-up [animation-delay:0.5s] opacity-0">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Test Hardware
          </h3>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTrigger("LED_ON")}
              className="gap-2"
            >
              <Lightbulb className="w-4 h-4" />
              LED ON
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTrigger("LED_OFF")}
              className="gap-2"
            >
              <Lightbulb className="w-4 h-4" />
              LED OFF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTrigger("BUZZER_ON")}
              className="gap-2"
            >
              <Volume2 className="w-4 h-4" />
              Buzzer ON
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTrigger("BUZZER_OFF")}
              className="gap-2"
            >
              <Volume2 className="w-4 h-4" />
              Buzzer OFF
            </Button>
          </div>
          {triggerError && (
            <p className="text-sm text-destructive">{triggerError}</p>
          )}
        </div>
      </main>

      <footer className="mt-12 text-center text-sm text-muted-foreground animate-fade-in-up [animation-delay:0.6s] opacity-0">
        <p>Designed for accessibility • ClearView</p>
      </footer>
    </div>
  );
};

export default Index;
