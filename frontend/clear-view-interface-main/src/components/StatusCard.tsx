import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";

interface StatusCardProps {
  title: string;
  status: "connected" | "disconnected" | "listening" | "idle";
  description?: string;
  details?: Record<string, string | boolean | number>;
}

export function StatusCard({ title, status, description, details }: StatusCardProps) {
  const getStatusIcon = () => {
    switch (status) {
      case "connected":
      case "listening":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "disconnected":
      case "idle":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "connected":
      case "listening":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
      case "disconnected":
      case "idle":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
    }
  };

  const statusLabel = {
    connected: "Connected",
    disconnected: "Disconnected",
    listening: "Listening",
    idle: "Idle",
  }[status];

  return (
    <Card className="border border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base">{title}</CardTitle>
            {description && <CardDescription className="text-xs mt-1">{description}</CardDescription>}
          </div>
          {getStatusIcon()}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Badge className={`${getStatusColor()} border-0 cursor-default`}>{statusLabel}</Badge>
        {details && (
          <div className="grid gap-2 text-sm">
            {Object.entries(details).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-muted-foreground capitalize">{key}:</span>
                <span className="text-foreground font-medium">
                  {typeof value === "boolean" ? (value ? "Yes" : "No") : String(value)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
