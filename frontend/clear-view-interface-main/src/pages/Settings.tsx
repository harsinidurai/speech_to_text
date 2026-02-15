import { useState, useEffect } from "react";
import { getEmergencyWords, setEmergencyWords, postTrigger } from "@/lib/api";
import { EmergencyWordsEditor } from "@/components/EmergencyWordsEditor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle, Volume2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Settings = () => {
  const [emergencyWords, setEmergencyWordsState] = useState<string[]>([]);
  const [comPort, setComPort] = useState("COM9");
  const [model, setModel] = useState("base");
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Load emergency words on mount
    getEmergencyWords()
      .then((res) => setEmergencyWordsState(res.words))
      .catch(() => {
        toast({
          title: "Error",
          description: "Failed to load emergency words",
          variant: "destructive",
        });
      })
      .finally(() => setIsLoading(false));

    // Load saved COM port from localStorage
    const savedPort = localStorage.getItem("comPort");
    if (savedPort) setComPort(savedPort);

    // Load saved model from localStorage
    const savedModel = localStorage.getItem("whisperModel");
    if (savedModel) setModel(savedModel);
  }, []);

  const handleSaveEmergencyWords = async (words: string[]) => {
    try {
      const res = await setEmergencyWords(words);
      setEmergencyWordsState(res.words);
      toast({
        title: "Success",
        description: "Emergency words updated",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to save emergency words",
        variant: "destructive",
      });
    }
  };

  const handleSaveComPort = () => {
    localStorage.setItem("comPort", comPort);
    toast({
      title: "Success",
      description: "COM port saved (requires backend restart to apply)",
    });
  };

  const handleSaveModel = () => {
    localStorage.setItem("whisperModel", model);
    toast({
      title: "Success",
      description: "Whisper model saved (requires backend restart to apply)",
    });
  };

  const handleTestBuzzer = async () => {
    try {
      await postTrigger("BUZZER_ON");
      setTimeout(() => {
        postTrigger("BUZZER_OFF").catch(() => {});
      }, 2000);
      toast({
        title: "Success",
        description: "Buzzer test activated",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to test buzzer",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Customize ClearView configuration</p>
        </div>

        {/* Alert */}
        <Alert className="mb-6 border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800">
          <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-200" />
          <AlertDescription className="text-yellow-800 dark:text-yellow-200">
            Changes to COM port and Whisper model require restarting the backend to take effect.
          </AlertDescription>
        </Alert>

        {/* Settings Grid */}
        <div className="grid gap-6">
          {/* Emergency Words Editor */}
          <EmergencyWordsEditor
            words={emergencyWords}
            onSave={handleSaveEmergencyWords}
            isLoading={isLoading}
          />

          {/* Hardware Configuration */}
          <Card className="border border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Hardware Configuration</CardTitle>
              <CardDescription>Arduino and serial port settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* COM Port */}
              <div className="space-y-2">
                <Label htmlFor="com-port">Arduino COM Port</Label>
                <div className="flex gap-2">
                  <Input
                    id="com-port"
                    placeholder="e.g., COM9 or /dev/ttyUSB0"
                    value={comPort}
                    onChange={(e) => setComPort(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleSaveComPort} variant="outline">
                    Save
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Windows: COM3-COM10, Linux: /dev/ttyUSB0, macOS: /dev/tty.usbserial
                </p>
              </div>

              {/* Test Buzzer */}
              <div>
                <Label className="block mb-3">Hardware Test</Label>
                <Button onClick={handleTestBuzzer} variant="outline" className="gap-2">
                  <Volume2 className="w-4 h-4" />
                  Test Buzzer (2 sec)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Whisper Configuration */}
          <Card className="border border-border/50">
            <CardHeader>
              <CardTitle className="text-base">Speech Recognition</CardTitle>
              <CardDescription>Whisper model selection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="model-select">Whisper Model</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger id="model-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tiny">Tiny (fastest, lowest quality)</SelectItem>
                    <SelectItem value="base">Base (default, balanced)</SelectItem>
                    <SelectItem value="small">Small (slower, better quality)</SelectItem>
                    <SelectItem value="medium">Medium (slower still, high quality)</SelectItem>
                    <SelectItem value="large">Large (slowest, highest quality)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Larger models provide better accuracy but require more time and CPU.
                </p>
              </div>
              <Button onClick={handleSaveModel} className="w-full">
                Save Model Selection
              </Button>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card className="border border-border/50">
            <CardHeader>
              <CardTitle className="text-base">System Information</CardTitle>
              <CardDescription>ClearView version and status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application:</span>
                  <span className="font-medium">ClearView v1.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Backend URL:</span>
                  <span className="font-medium text-xs break-all">
                    {import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:5000"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
