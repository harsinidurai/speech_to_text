import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

interface EmergencyWordsEditorProps {
  words: string[];
  onSave: (words: string[]) => Promise<void>;
  isLoading?: boolean;
}

export function EmergencyWordsEditor({ words: initialWords, onSave, isLoading }: EmergencyWordsEditorProps) {
  const [words, setWords] = useState<string[]>(initialWords);
  const [newWord, setNewWord] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const addWord = () => {
    const trimmed = newWord.trim().toLowerCase();
    if (trimmed && !words.includes(trimmed)) {
      setWords([...words, trimmed]);
      setNewWord("");
    }
  };

  const removeWord = (word: string) => {
    setWords(words.filter((w) => w !== word));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(words);
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addWord();
    }
  };

  return (
    <Card className="border border-border/50">
      <CardHeader>
        <CardTitle className="text-base">Emergency Words</CardTitle>
        <CardDescription>Words that trigger emergency alert</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Words */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Current Words</label>
          <div className="flex flex-wrap gap-2">
            {words.map((word) => (
              <Badge key={word} variant="secondary" className="gap-1">
                {word}
                <button
                  onClick={() => removeWord(word)}
                  className="ml-1 hover:opacity-70"
                  aria-label={`Remove ${word}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        {/* Add New Word */}
        <div>
          <label htmlFor="new-word" className="text-sm font-medium text-foreground mb-2 block">
            Add New Word
          </label>
          <div className="flex gap-2">
            <Input
              id="new-word"
              placeholder="Type a word..."
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading || isSaving}
              className="flex-1"
            />
            <Button
              onClick={addWord}
              disabled={!newWord.trim() || isLoading || isSaving}
              size="sm"
              className="gap-1"
            >
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={isSaving || isLoading} className="w-full">
          {isSaving ? "Saving..." : "Save Emergency Words"}
        </Button>
      </CardContent>
    </Card>
  );
}
