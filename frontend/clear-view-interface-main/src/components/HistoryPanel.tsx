import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, Clock } from "lucide-react";

interface HistoryItem {
  text: string;
  emergency: boolean;
  timestamp: string;
}

interface HistoryPanelProps {
  items: HistoryItem[];
  isLoading?: boolean;
}

export function HistoryPanel({ items, isLoading }: HistoryPanelProps) {
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch {
      return "N/A";
    }
  };

  return (
    <Card className="border border-border/50 h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Transcription History</CardTitle>
        <CardDescription className="text-xs">Last 10 recordings</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Loading...
            </div>
          ) : items.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              No history yet
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-muted/50 border border-border/30 text-sm"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Clock className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground">
                        {formatTime(item.timestamp)}
                      </span>
                    </div>
                    {item.emergency && (
                      <Badge variant="destructive" className="gap-1 flex-shrink-0">
                        <AlertTriangle className="w-3 h-3" />
                        Emergency
                      </Badge>
                    )}
                  </div>
                  <p className="text-foreground break-words">{item.text}</p>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
