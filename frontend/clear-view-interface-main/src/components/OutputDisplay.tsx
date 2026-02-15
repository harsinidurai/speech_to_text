import { cn } from "@/lib/utils";
import { Volume2, AlertTriangle } from "lucide-react";

interface OutputDisplayProps {
  transcription: string;
  emergency: boolean;
  isProcessing: boolean;
}

export function OutputDisplay({
  transcription,
  emergency,
  isProcessing,
}: OutputDisplayProps) {
  return (
    <div
      className={cn(
        "w-full max-w-lg mx-auto p-8 rounded-2xl transition-all duration-500",
        "bg-card shadow-[var(--shadow-card)] border border-border/50",
        emergency && "border-destructive/60 bg-destructive/5"
      )}
    >
      {emergency && (
        <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-destructive/20 text-destructive">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span className="text-sm font-semibold">EMERGENCY DETECTED</span>
        </div>
      )}
      <div className="flex items-center gap-3 mb-4">
        <div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            emergency ? "bg-destructive/20" : "bg-gradient-to-br from-primary/20 to-accent/20"
          )}
        >
          <Volume2 className={cn("w-5 h-5", emergency ? "text-destructive" : "text-primary")} />
        </div>
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Transcription
        </span>
      </div>

      <div className="min-h-[80px] flex items-center justify-center">
        {isProcessing ? (
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse [animation-delay:0.2s]" />
            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse [animation-delay:0.4s]" />
            <span className="ml-3 text-muted-foreground">Listening...</span>
          </div>
        ) : transcription ? (
          <p
            className={cn(
              "text-2xl md:text-3xl font-semibold text-center break-words",
              emergency ? "text-destructive" : "text-foreground"
            )}
          >
            {transcription}
          </p>
        ) : (
          <p className="text-lg text-muted-foreground text-center">
            Press Speak to start
          </p>
        )}
      </div>
    </div>
  );
}
