import { useState } from "react";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MicrophoneButtonProps {
  onRecord: () => Promise<void>;
  isProcessing: boolean;
}

export function MicrophoneButton({ onRecord, isProcessing }: MicrophoneButtonProps) {
  const [isRecording, setIsRecording] = useState(false);

  const handleClick = async () => {
    if (isRecording || isProcessing) return;

    setIsRecording(true);

    try {
      await onRecord();
    } finally {
      setIsRecording(false);
    }
  };

  const active = isRecording || isProcessing;

  return (
    <div className="relative inline-flex items-center justify-center">
      {active && (
        <>
          <span className="absolute w-40 h-40 rounded-full bg-destructive/20 pulse-ring" />
          <span className="absolute w-48 h-48 rounded-full bg-destructive/10 pulse-ring [animation-delay:0.5s]" />
        </>
      )}

      {!active && (
        <span className="absolute w-36 h-36 rounded-full bg-primary/20 pulse-ring" />
      )}

      <button
        onClick={handleClick}
        disabled={isProcessing}
        className={cn(
          "relative z-10 w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300",
          "shadow-[var(--shadow-button)] hover:scale-105 active:scale-95",
          "focus:outline-none focus:ring-4 focus:ring-primary/30",
          active && "bg-destructive recording-pulse",
          isProcessing && "cursor-wait",
          !active && "bg-gradient-to-br from-primary to-accent hover:shadow-[var(--shadow-glow)]"
        )}
        aria-label={active ? "Processing..." : "Speak"}
      >
        {isProcessing ? (
          <Loader2 className="w-12 h-12 text-primary-foreground animate-spin" />
        ) : isRecording ? (
          <MicOff className="w-12 h-12 text-primary-foreground" />
        ) : (
          <Mic className="w-12 h-12 text-primary-foreground" />
        )}
      </button>
    </div>
  );
}
