"use client";

import { CheckCircle2, UserCircle, Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ActionItem {
    task: string;
    assignee?: string;
    due?: string;
    status?: "pending" | "done";
}

interface ActionItemListProps {
    items: ActionItem[];
}

export function ActionItemList({ items }: ActionItemListProps) {
    if (!items || items.length === 0) return null;

    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm my-4">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-slate-900">Action Items</span>
                </div>
                <span className="text-xs text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                    {items.length} Tasks
                </span>
            </div>

            <div className="divide-y divide-slate-100">
                {items.map((item, idx) => (
                    <div key={idx} className="p-4 group hover:bg-slate-50 transition-colors">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 relative">
                                <div className="h-5 w-5 rounded-full border-2 border-slate-300 group-hover:border-primary transition-colors cursor-pointer" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-900 leading-snug group-hover:text-primary transition-colors">
                                    {item.task}
                                </p>

                                <div className="flex items-center gap-4 mt-2">
                                    {item.assignee && (
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <UserCircle className="h-3.5 w-3.5" />
                                            <span>{item.assignee}</span>
                                        </div>
                                    )}
                                    {item.due && (
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                            <Calendar className="h-3.5 w-3.5" />
                                            <span>{item.due}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex justify-end">
                <Button variant="ghost" size="sm" className="h-8 text-xs font-semibold text-primary hover:text-primary/80 hover:bg-primary/5">
                    Sync to Tasks <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
            </div>
        </div>
    );
}
