const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:5000";

export interface SpeechResponse {
  text: string;
  emergency: boolean;
}

export interface HealthResponse {
  status: string;
  arduino: boolean;
  port: number;
  whisper_model: string;
  listening: boolean;
  personal_model: {
    enabled: boolean;
    path: string;
    exists: boolean;
  };
}

export interface HistoryItem {
  text: string;
  emergency: boolean;
  timestamp: string;
}

export interface HistoryResponse {
  history: HistoryItem[];
}

export interface LatestTextResponse {
  text: string | null;
  emergency: boolean;
  timestamp: string | null;
}

export interface EmergencyWordsResponse {
  words: string[];
}

export async function postSpeech(): Promise<SpeechResponse> {
  const res = await fetch(`${BACKEND_URL}/api/speech`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText || "Speech API failed");
  }
  return res.json();
}

export async function getHealth(): Promise<HealthResponse> {
  const res = await fetch(`${BACKEND_URL}/api/health`);
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}

export async function postTrigger(command: "LED_ON" | "LED_OFF" | "BUZZER_ON" | "BUZZER_OFF"): Promise<void> {
  const res = await fetch(`${BACKEND_URL}/api/trigger`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ command }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText || "Trigger failed");
  }
}

export async function getHistory(): Promise<HistoryResponse> {
  const res = await fetch(`${BACKEND_URL}/api/history`);
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
}

export async function getLatestText(): Promise<LatestTextResponse> {
  const res = await fetch(`${BACKEND_URL}/api/latest_text`);
  if (!res.ok) throw new Error("Failed to fetch latest text");
  return res.json();
}

export async function getEmergencyWords(): Promise<EmergencyWordsResponse> {
  const res = await fetch(`${BACKEND_URL}/api/emergency_words`);
  if (!res.ok) throw new Error("Failed to fetch emergency words");
  return res.json();
}

export async function setEmergencyWords(words: string[]): Promise<EmergencyWordsResponse> {
  const res = await fetch(`${BACKEND_URL}/api/emergency_words`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ words }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText || "Failed to set emergency words");
  }
  return res.json();
}

export async function startListening(): Promise<{ ok: boolean; message: string }> {
  const res = await fetch(`${BACKEND_URL}/api/start_listening`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText || "Failed to start listening");
  }
  return res.json();
}

export async function stopListening(): Promise<{ ok: boolean; message: string }> {
  const res = await fetch(`${BACKEND_URL}/api/stop_listening`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || res.statusText || "Failed to stop listening");
  }
  return res.json();
}
