"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Sparkles, Loader2, Copy, Check, Info } from "lucide-react"
import type { CallRecord } from "@/features/calls/api"
import { askCallAI } from "@/features/calls/api"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface Message {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
}

interface CallAIChatProps {
    call: CallRecord
}

const SUGGESTED_PROMPTS = [
    { label: "Summarize call", icon: "📝" },
    { label: "Action items", icon: "✅" },
    { label: "Key takeaways", icon: "💡" },
    { label: "Check compliance", icon: "⚖️" },
    { label: "Draft follow-up", icon: "✉️" },
]

export function CallAIChat({ call }: CallAIChatProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Hello! I've analyzed this call. How can I help you? I can summarize the discussion, identify action items, or check for specific details.",
            timestamp: new Date(),
        },
    ])
    const [input, setInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [copiedId, setCopiedId] = useState<string | null>(null)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isLoading])

    const handleSend = async (text: string = input) => {
        const messageText = text.trim()
        if (!messageText) return

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: messageText,
            timestamp: new Date(),
        }

        setMessages((prev) => [...prev, userMsg])
        if (text === input) setInput("")
        setIsLoading(true)

        try {
            const result = await askCallAI(messageText, call.id)

            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: result.response,
                timestamp: new Date(),
            }

            setMessages((prev) => [...prev, aiMsg])
        } catch (err) {
            console.error(err)
            toast.error("Failed to get AI response")
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "Sorry, I encountered an error processing your request. Please try again.",
                timestamp: new Date(),
            }
            setMessages((prev) => [...prev, errorMsg])
        } finally {
            setIsLoading(false)
        }
    }

    const handleCopy = (content: string, id: string) => {
        navigator.clipboard.writeText(content)
        setCopiedId(id)
        toast.success("Copied to clipboard")
        setTimeout(() => setCopiedId(null), 2000)
    }

    return (
        <div className="flex flex-col h-full w-full bg-white overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b flex items-center justify-between bg-slate-50/50 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/20 shadow-sm">
                        <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm text-slate-900 leading-none">Call Assistant</h3>
                        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1.5 flex items-center gap-1">
                            <Info className="h-2.5 w-2.5" /> Analyzing: {call.sourceE164 || "Unknown"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-6 py-8 scrollbar-thin scrollbar-thumb-slate-200">
                <div className="max-w-2xl mx-auto space-y-8">
                    {messages.map((m) => (
                        <div
                            key={m.id}
                            className={cn(
                                "group flex gap-3",
                                m.role === "user" ? "flex-row-reverse" : "flex-row"
                            )}
                        >
                            <Avatar className={cn(
                                "h-8 w-8 shrink-0 mt-1 border",
                                m.role === "assistant" ? "bg-primary/10 border-primary/10" : "bg-slate-100 border-slate-200"
                            )}>
                                <AvatarFallback className={cn(
                                    "text-[10px] font-bold",
                                    m.role === "assistant" ? "text-primary" : "text-slate-600"
                                )}>
                                    {m.role === "assistant" ? "AI" : "Me"}
                                </AvatarFallback>
                            </Avatar>

                            <div className={cn(
                                "flex flex-col min-w-0 flex-1",
                                m.role === "user" ? "items-end" : "items-start"
                            )}>
                                <div className={cn(
                                    "flex items-center gap-2 mb-1.5 px-0.5",
                                    m.role === "user" && "flex-row-reverse"
                                )}>
                                    <span className="text-[11px] font-bold text-slate-900">
                                        {m.role === "assistant" ? "The Dial AI" : "Me"}
                                    </span>
                                    <span className="text-[10px] font-medium text-slate-400">
                                        {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>

                                <div className="relative group/bubble max-w-[90%] md:max-w-[85%]">
                                    <div
                                        className={cn(
                                            "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all",
                                            m.role === "user"
                                                ? "bg-primary text-white rounded-tr-none"
                                                : "bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-none group-hover:bg-slate-100/50"
                                        )}
                                    >
                                        <div className="whitespace-pre-wrap">{m.content}</div>
                                    </div>

                                    {m.role === "assistant" && (
                                        <button
                                            onClick={() => handleCopy(m.content, m.id)}
                                            className="absolute -right-10 top-2 opacity-0 group-hover/bubble:opacity-100 p-1.5 rounded-md bg-white border border-slate-200 shadow-sm hover:bg-slate-50 transition-all"
                                            title="Copy response"
                                        >
                                            {copiedId === m.id ? <Check className="h-3 w-3 text-green-600" /> : <Copy className="h-3 w-3 text-slate-400" />}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex gap-3">
                            <Avatar className="h-8 w-8 shrink-0 mt-1 border bg-primary/10 border-primary/10">
                                <AvatarFallback className="text-[10px] font-bold text-primary">AI</AvatarFallback>
                            </Avatar>
                            <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input and Suggested Area */}
            <div className="px-6 py-6 border-t bg-white shrink-0">
                <div className="max-w-2xl mx-auto space-y-4">
                    {/* Suggested Prompts */}
                    {!isLoading && messages.length <= 2 && (
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
                            {SUGGESTED_PROMPTS.map((prompt) => (
                                <button
                                    key={prompt.label}
                                    onClick={() => handleSend(prompt.label)}
                                    className="flex-none px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-1.5 whitespace-nowrap"
                                >
                                    <span>{prompt.icon}</span>
                                    {prompt.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Field */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault()
                            handleSend()
                        }}
                        className="relative flex items-center"
                    >
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask the AI about this call..."
                            className="pr-12 py-6 bg-slate-50 border-slate-200 focus:bg-white focus:ring-primary/20 rounded-2xl transition-all"
                            disabled={isLoading}
                        />
                        <Button
                            type="submit"
                            size="icon"
                            className="absolute right-2 h-9 w-9 bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 disabled:opacity-50 transition-all"
                            disabled={isLoading || !input.trim()}
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                    <p className="text-[10px] text-center text-slate-400 font-medium tracking-tight">
                        AI may provide inaccurate info. Verify key facts.
                    </p>
                </div>
            </div>
        </div>
    )
}
