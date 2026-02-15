import { useState, useEffect } from "react";
import { MicrophoneButton } from "@/components/MicrophoneButton";
import { OutputDisplay } from "@/components/OutputDisplay";
import { StatusCard } from "@/components/StatusCard";
import { HistoryPanel } from "@/components/HistoryPanel";
import { Button } from "@/components/ui/button";
import { postSpeech, postTrigger, getHealth, getHistory, startListening, stopListening, HistoryItem } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { AudioWaveform, Lightbulb, Volume2, Loader2 } from "lucide-react";

const Dashboard = () => {
  const [transcription, setTranscription] = useState<string>("");
  const [emergency, setEmergency] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [arduinoConnected, setArduinoConnected] = useState<boolean | null>(null);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [triggerError, setTriggerError] = useState<string | null>(null);
  const { toast } = useToast();

  // Load health and history on mount
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const health = await getHealth();
        setArduinoConnected(health.arduino);
        setIsListening(health.listening);
      } catch {
        setArduinoConnected(false);
      }

      await refreshHistory();
    };

    loadInitialData();

    // Poll health and history every 3 seconds
    const interval = setInterval(async () => {
      try {
        const health = await getHealth();
        setIsListening(health.listening);
      } catch {
        // Silent fail
      }
      await refreshHistory();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const refreshHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const res = await getHistory();
      setHistoryItems(res.history);
    } catch {
      // Silent fail
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleSpeak = async (): Promise<void> => {
    setIsProcessing(true);
    setEmergency(false);
    setTranscription("");
    try {
      const data = await postSpeech();
      setTranscription(data.text);
      setEmergency(data.emergency);
      // Refresh history after new recording
      await refreshHistory();
    } catch (err) {
      setTranscription("");
      setEmergency(false);
      const msg = err instanceof Error ? err.message : "Recording failed";
      setTranscription(`Error: ${msg}`);
      toast({
        title: "Error",
        description: msg,
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartListening = async () => {
    try {
      await startListening();
      setIsListening(true);
      toast({
        title: "Success",
        description: "Continuous listening started",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to start listening",
        variant: "destructive",
      });
    }
  };

  const handleStopListening = async () => {
    try {
      await stopListening();
      setIsListening(false);
      toast({
        title: "Success",
        description: "Continuous listening stopped",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to stop listening",
        variant: "destructive",
      });
    }
  };

  const handleTrigger = async (cmd: "LED_ON" | "LED_OFF" | "BUZZER_ON" | "BUZZER_OFF") => {
    setTriggerError(null);
    try {
      await postTrigger(cmd);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Trigger failed";
      setTriggerError(msg);
    }
  };

  return (
    <div className="pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Dashboard
              </h1>
              <p className="text-muted-foreground">
                Voice recognition and emergency detection system
              </p>
            </div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent">
              <AudioWaveform className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
        </header>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatusCard
            title="Arduino"
            status={arduinoConnected ? "connected" : "disconnected"}
            description="Serial communication"
            details={{
              port: "COM9",
              "baud rate": "9600",
            }}
          />
          <StatusCard
            title="Listening"
            status={isListening ? "listening" : "idle"}
            description="Continuous recording mode"
            details={{
              mode: isListening ? "Active" : "Inactive",
            }}
          />
          <StatusCard
            title="System"
            status={arduinoConnected ? "connected" : "disconnected"}
            description="Overall health"
            details={{
              status: arduinoConnected ? "Operational" : "Check Connection",
            }}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Recording Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recording Controls */}
            <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-card shadow-sm border border-border/50">
              <MicrophoneButton onRecord={handleSpeak} isProcessing={isProcessing} />
              <p className="text-sm text-muted-foreground">
                {isProcessing ? "Listening..." : "Tap to record"}
              </p>
            </div>

            {/* Transcription Output */}
            <OutputDisplay
              transcription={transcription}
              emergency={emergency}
              isProcessing={isProcessing}
            />

            {/* Listening Control */}
            <div className="flex gap-2">
              {!isListening ? (
                <Button onClick={handleStartListening} className="flex-1" size="lg">
                  <Loader2 className="w-4 h-4 mr-2" />
                  Start Continuous Listening
                </Button>
              ) : (
                <Button onClick={handleStopListening} variant="destructive" className="flex-1" size="lg">
                  <Loader2 className="w-4 h-4 mr-2" />
                  Stop Continuous Listening
                </Button>
              )}
            </div>
          </div>

          {/* History Section */}
          <div className="lg:col-span-1">
            <HistoryPanel items={historyItems} isLoading={isLoadingHistory} />
          </div>
        </div>

        {/* Hardware Test Section */}
        <div className="p-6 rounded-2xl bg-card shadow-sm border border-border/50">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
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
          {triggerError && <p className="text-sm text-destructive mt-3">{triggerError}</p>}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Designed for accessibility • ClearView v1.0</p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
