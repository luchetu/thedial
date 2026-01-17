"use client";

import { Sparkles, Hash } from "lucide-react";
import { cn } from "@/lib/utils";

interface DealDiscoveryCardProps {
    data: {
        budget?: string;
        priority?: string;
        tags?: string[];
        [key: string]: any;
    };
}

export function DealDiscoveryCard({ data }: DealDiscoveryCardProps) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl max-w-md my-4">
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-4 w-4 text-orange-500" />
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                    Deal Intelligence
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Budget Card */}
                <div className="bg-slate-950/50 border border-slate-800 rounded-lg p-4">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Budget</p>
                    <p className="text-lg font-bold text-white">{data.budget || "N/A"}</p>
                </div>

                {/* Priority Card */}
                <div className="bg-orange-950/20 border border-orange-500/20 rounded-lg p-4">
                    <p className="text-[10px] text-orange-500 font-bold uppercase mb-1">Priority</p>
                    <p className="text-lg font-bold text-orange-200">{data.priority || "N/A"}</p>
                </div>
            </div>

            {/* Tags */}
            {data.tags && data.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/50">
                    {data.tags.map((tag, idx) => (
                        <div
                            key={idx}
                            className="px-3 py-1.5 rounded bg-orange-500/10 border border-orange-500/20 flex items-center gap-1.5"
                        >
                            <Hash className="h-3 w-3 text-orange-500" />
                            <span className="text-xs font-medium text-orange-200">{tag}</span>
                        </div>
                    ))}
                    <span className="text-xs text-slate-600 italic self-center ml-2">
                        Tagged for property search
                    </span>
                </div>
            )}
        </div>
    );
}
