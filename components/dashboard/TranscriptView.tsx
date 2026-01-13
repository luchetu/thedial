import { useCallTranscript } from "@/features/calls/hooks/useCallTranscript";
import { CallRecord } from "@/features/calls/api";
import { Loader2, Copy, Check, Share2, Sparkles, ListChecks, Target, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface TranscriptViewProps {
    call: CallRecord;
    resolveContactName?: (phoneNumber: string) => string | null;
}

export function TranscriptView({ call, resolveContactName }: TranscriptViewProps) {
    const { data: segments, isLoading, isError } = useCallTranscript(call.id);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopySegment = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        toast.success("Segment copied to clipboard");
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleCopyAll = () => {
        if (!segments) return;
        const fullTranscript = segments
            .map((s) => {
                const identity = s.participantIdentity || "Unknown";
                const name = resolveContactName?.(identity) || identity;
                return `[${name}]: ${s.text}`;
            })
            .join("\n");
        navigator.clipboard.writeText(fullTranscript);
        toast.success("Full transcript copied to clipboard");
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-12 space-y-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground animate-pulse">Loading transcript...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-6 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <span className="font-bold">!</span>
                </div>
                <div>
                    <p className="font-semibold">Failed to load transcript</p>
                    <p className="text-xs opacity-80">There was an error retrieving the conversation data.</p>
                </div>
            </div>
        );
    }

    if (!segments || segments.length === 0) {
        if (call.metadata?.transcription?.text) {
            return (
                <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b">
                        <h4 className="font-semibold text-sm">Summary Transcript</h4>
                        <Button variant="ghost" size="sm" onClick={() => {
                            navigator.clipboard.writeText(call.metadata?.transcription?.text || "");
                            toast.success("Transcript copied");
                        }}>
                            <Copy className="h-3.5 w-3.5 mr-2" /> Copy
                        </Button>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                        <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                            {call.metadata.transcription.text}
                        </p>
                    </div>
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center space-y-2">
                <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mb-2">
                    <Loader2 className="h-6 w-6 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-900">No transcript available</p>
                <p className="text-xs text-slate-500">The transcription for this call is still being processed or was not enabled.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between mb-4 shrink-0">
                <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-900 uppercase tracking-tight">Conversation</h4>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold">{segments.length} segments</span>
                </div>
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 px-3 text-xs" onClick={handleCopyAll}>
                                <Share2 className="h-3.5 w-3.5 mr-2" /> Copy All
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Copy full formatted transcript</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            <div className="flex-1 min-h-0 relative">
                <div className="absolute inset-0 overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-slate-200">
                    <div className="space-y-6 pb-6">
                        {/* AI Insights Section */}
                        {(call.metadata?.transcription?.summary || call.metadata?.transcription?.actionItems) && (
                            <div className="bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 border border-indigo-100/50 rounded-2xl p-6 shadow-sm overflow-hidden relative group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Sparkles className="h-12 w-12 text-indigo-600" />
                                </div>

                                <div className="flex items-center gap-2 mb-4">
                                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                                        <Sparkles className="h-4 w-4" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 tracking-tight">AI Insights</h3>
                                </div>

                                <div className="grid gap-6">
                                    {call.metadata?.transcription?.summary && (
                                        <div className="relative pl-4 border-l-2 border-indigo-200">
                                            <h4 className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em] mb-2">Executive Summary</h4>
                                            <p className="text-sm text-slate-700 leading-relaxed font-medium">
                                                {call.metadata.transcription.summary}
                                            </p>
                                        </div>
                                    )}

                                    {call.metadata?.transcription?.actionItems && call.metadata.transcription.actionItems.length > 0 && (
                                        <div className="relative pl-4 border-l-2 border-purple-200">
                                            <h4 className="text-[10px] font-bold text-purple-600 uppercase tracking-[0.2em] mb-3">Action Items & Next Steps</h4>
                                            <ul className="space-y-3">
                                                {call.metadata.transcription.actionItems.map((item, i) => (
                                                    <li key={i} className="flex gap-3 text-sm text-slate-700 items-start group/item">
                                                        <div className="h-5 w-5 rounded-full bg-purple-100 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-purple-600 group-hover/item:text-white transition-colors">
                                                            <Check className="h-3 w-3" />
                                                        </div>
                                                        <span className="font-medium">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {segments.map((segment) => {
                            const identity = segment.participantIdentity || "Unknown";
                            const resolvedName = resolveContactName?.(identity);
                            const initials = (resolvedName || identity).slice(0, 2).toUpperCase();

                            let isAgent = false;
                            if (call.direction === "inbound") {
                                if (segment.participantIdentity === call.destinationE164) isAgent = true;
                            } else {
                                if (segment.participantIdentity === call.sourceE164) isAgent = true;
                            }

                            const timeStr = segment.startTime
                                ? new Date(segment.startTime * 1000).toISOString().substr(14, 5)
                                : "";

                            return (
                                <div key={segment.id} className={cn("group flex gap-3", isAgent ? "flex-row-reverse" : "flex-row")}>
                                    <Avatar className={cn("h-8 w-8 shrink-0 mt-1 border", isAgent ? "bg-primary/10 border-primary/20" : "bg-slate-100 border-slate-200")}>
                                        <AvatarFallback className={cn("text-[10px] font-bold", isAgent ? "text-primary" : "text-slate-600")}>
                                            {isAgent ? "Me" : initials}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className={cn("flex flex-col max-w-[85%]", isAgent ? "items-end" : "items-start")}>
                                        <div className={cn("flex items-center gap-2 mb-1.5 px-1", isAgent ? "flex-row-reverse" : "flex-row")}>
                                            <span className="text-[11px] font-bold text-slate-900">
                                                {isAgent ? "Agent (Me)" : (resolvedName || identity)}
                                            </span>
                                            <span className="text-[10px] font-medium text-slate-400">
                                                {timeStr}
                                            </span>
                                        </div>

                                        <div className="relative group/bubble">
                                            <div className={cn(
                                                "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all relative",
                                                isAgent
                                                    ? "bg-primary text-white rounded-tr-none"
                                                    : "bg-white border border-slate-200 text-slate-700 rounded-tl-none group-hover:bg-slate-50"
                                            )}>
                                                <p className="whitespace-pre-wrap">{segment.text}</p>
                                            </div>

                                            <button
                                                onClick={() => handleCopySegment(segment.text, segment.id)}
                                                className={cn(
                                                    "absolute top-2 opacity-0 group-hover/bubble:opacity-100 transition-opacity p-1.5 rounded-md bg-white border border-slate-200 shadow-sm hover:bg-slate-50",
                                                    isAgent ? "-left-10" : "-right-10"
                                                )}
                                                title="Copy segment"
                                            >
                                                {copiedId === segment.id ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3 text-slate-400" />}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
