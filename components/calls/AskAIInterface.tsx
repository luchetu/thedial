"use client";

import { useState } from "react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AskAIInterfaceProps {
  onAsk?: (prompt: string) => Promise<string>;
  onAskStream?: (prompt: string, onChunk: (chunk: string) => void) => Promise<void>;
  initialPrompt?: string;
}

import { ActionItemList } from "./ai-widgets/ActionItemList";
import { DealDiscoveryCard } from "./ai-widgets/DealDiscoveryCard";

interface WidgetData {
  type: string;
  data: any;
}

export function AskAIInterface({ onAsk, onAskStream, initialPrompt = "" }: AskAIInterfaceProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [response, setResponse] = useState<string | null>(null);
  const [widgets, setWidgets] = useState<WidgetData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Update prompt when initialPrompt changes (template selection)
  React.useEffect(() => {
    setPrompt(initialPrompt);
    // Clear previous response when template changes
    setResponse(null);
    setWidgets([]);
  }, [initialPrompt]);

  // Auto-scroll to bottom when response updates
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [response, widgets]);

  const parseWidgets = (text: string) => {
    const widgetRegex = /<widget type="([^"]+)">\s*([\s\S]*?)\s*<\/widget>/g;
    const foundWidgets: WidgetData[] = [];
    let cleanText = text;

    let match;
    while ((match = widgetRegex.exec(text)) !== null) {
      try {
        const type = match[1];
        const jsonContent = match[2];
        const data = JSON.parse(jsonContent);
        foundWidgets.push({ type, data });

        // Remove the widget XML from the display text
        cleanText = cleanText.replace(match[0], "");
      } catch (e) {
        console.error("Failed to parse widget JSON", e);
      }
    }

    return { cleanText, foundWidgets };
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setResponse("");
    setWidgets([]);

    try {
      if (onAskStream) {
        let fullResponseBuffer = "";
        await onAskStream(prompt, (chunk) => {
          fullResponseBuffer += chunk;
          // Try to parse widgets on every chunk? Or just wait until end?
          // For true streaming we should try to detect, but splitting XML stream is hard.
          // Simplest approach: Render text as is, but hide the XML block via CSS or naive replace?
          // Better: Only process widgets when the tag closes.

          // Parsing strategy: 
          // 1. Always update full buffer
          // 2. Parse buffer for COMPLETE widgets
          // 3. Update clean text and widget state

          const { cleanText, foundWidgets } = parseWidgets(fullResponseBuffer);
          setResponse(cleanText);
          if (foundWidgets.length > 0) {
            setWidgets(foundWidgets);
          }
        });
      } else if (onAsk) {
        const result = await onAsk(prompt);
        const { cleanText, foundWidgets } = parseWidgets(result);
        setResponse(cleanText);
        setWidgets(foundWidgets);
      } else {
        // Mock response
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setResponse("AI functionality coming soon...");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Input Area */}
      <div className="space-y-2">
        <div className="relative">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI about your calls... (Press Cmd/Ctrl + Enter to submit)"
            className="min-h-[120px] resize-none pr-12"
            disabled={isLoading}
          />
          <div className="absolute bottom-2 right-2">
            <Button
              onClick={handleSubmit}
              disabled={!prompt.trim() || isLoading}
              size="sm"
              className="h-8"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Ask AI
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <Card className="border-destructive shrink-0">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Response Area */}
      {(response || widgets.length > 0) && (
        <Card className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
          <CardContent className="pt-6 flex-1 overflow-auto" ref={scrollRef}>
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <div className="whitespace-pre-wrap mb-6">{response}</div>

              {/* Widgets Area */}
              <div className="space-y-6">
                {widgets.map((widget, idx) => {
                  if (widget.type === "deal_intelligence") {
                    return <DealDiscoveryCard key={idx} data={widget.data} />;
                  }
                  if (widget.type === "action_items") {
                    return <ActionItemList key={idx} items={widget.data} />;
                  }
                  return null;
                })}
              </div>

              {isLoading && <span className="inline-block w-2 h-4 align-middle ml-1 animate-pulse bg-slate-400"></span>}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!response && widgets.length === 0 && !isLoading && !error && (
        <Card className="flex-1 flex items-center justify-center border-dashed">
          <CardContent className="text-center text-muted-foreground">
            <p className="font-medium">Enter a prompt above to get started</p>
            <p className="text-sm mt-2">Try asking for "Budget and Priority" or "Next steps"</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

