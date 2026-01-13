"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type SystemType = "cell" | "voip" | "pbx" | "whatsapp";

export default function PhoneSystemSlider() {
    const [activeSystem, setActiveSystem] = useState<SystemType>("cell");

    return (
        <div className="flex flex-col items-center w-full max-w-[500px] mx-auto">
            {/* Slider Tabs */}
            <div className="flex p-1 px-2 mb-12 bg-slate-100 rounded-full border border-slate-200 overflow-x-auto no-scrollbar max-w-[calc(100vw-2rem)] sm:max-w-full relative shadow-sm">
                <button
                    onClick={() => setActiveSystem("cell")}
                    className={cn(
                        "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap",
                        activeSystem === "cell"
                            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                            : "text-slate-500 hover:text-slate-900"
                    )}
                >
                    Mobile
                </button>
                <button
                    onClick={() => setActiveSystem("whatsapp")}
                    className={cn(
                        "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap",
                        activeSystem === "whatsapp"
                            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                            : "text-slate-500 hover:text-slate-900"
                    )}
                >
                    WhatsApp
                </button>
                <button
                    onClick={() => setActiveSystem("voip")}
                    className={cn(
                        "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap",
                        activeSystem === "voip"
                            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                            : "text-slate-500 hover:text-slate-900"
                    )}
                >
                    VoIP App
                </button>
                <button
                    onClick={() => setActiveSystem("pbx")}
                    className={cn(
                        "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap",
                        activeSystem === "pbx"
                            ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                            : "text-slate-500 hover:text-slate-900"
                    )}
                >
                    Legacy PBX
                </button>
                <div className="min-w-[40px] shrink-0 h-1" />
            </div>

            {/* Mocks Container */}
            <div className="relative w-full h-[600px] flex items-center justify-center">

                {/* --- MOBILE MOCK (iPhone) --- */}
                <div
                    className={cn(
                        "absolute transition-all duration-500 ease-in-out transform",
                        activeSystem === "cell"
                            ? "opacity-100 translate-x-0 scale-100 z-10"
                            : "opacity-0 -translate-x-8 scale-95 z-0 pointer-events-none"
                    )}
                >
                    <div className="relative mx-auto h-[600px] w-[300px] rounded-[3.5rem] bg-slate-950 p-2 shadow-2xl ring-1 ring-slate-900/10">
                        <div className="absolute inset-0 rounded-[3.5rem] ring-4 ring-slate-900/20 pointer-events-none"></div>
                        <div className="h-full w-full overflow-hidden rounded-[2.8rem] bg-slate-900 relative">
                            {/* Background & Glows */}
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950"></div>
                            <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-blue-500/5 blur-[50px] mix-blend-screen"></div>
                            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-orange-500/5 blur-[50px] mix-blend-screen"></div>

                            {/* Status Bar */}
                            <div className="absolute top-0 w-full px-7 py-5 flex justify-between text-white text-[12px] font-medium z-10">
                                <span>9:41</span>
                                <div className="flex gap-1.5 items-center">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z" opacity=".3" /><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z" /></svg>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" /></svg>
                                </div>
                            </div>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-8 w-32 bg-black rounded-b-2xl z-20"></div>

                            {/* Call Info */}
                            <div className="relative z-10 pt-28 px-8 space-y-2">
                                <div className="flex justify-between items-end text-white/50">
                                    <span className="text-xl font-medium tracking-tight">The Dial AI</span>
                                    <span className="text-sm font-medium tracking-widest uppercase mb-1">HOLD</span>
                                </div>
                                <div className="flex justify-between items-end text-white">
                                    <span className="text-3xl font-semibold tracking-tight">Humphrey</span>
                                    <span className="text-lg font-medium tracking-wide mb-0.5">00:12</span>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="absolute bottom-12 w-full px-8 space-y-8">
                                <div className="grid grid-cols-3 gap-x-4 gap-y-6">
                                    {/* Standard icons... */}
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/10"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg></div>
                                        <span className="text-[11px] text-white font-medium">mute</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/10"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4" /></svg></div>
                                        <span className="text-[11px] text-white font-medium">keypad</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/10"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg></div>
                                        <span className="text-[11px] text-white font-medium">speaker</span>
                                    </div>

                                    {/* MERGE BUTTON HIGHLIGHT */}
                                    <div className="relative flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className="absolute -inset-3 rounded-full bg-white/20 blur-xl animate-pulse"></div>
                                        <div className="relative h-16 w-16 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] z-10 transform transition-transform group-hover:scale-105">
                                            <svg className="w-8 h-8 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                            </svg>
                                        </div>
                                        <span className="relative z-10 text-[11px] text-white font-bold drop-shadow-md">merge calls</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/10"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></div>
                                        <span className="text-[11px] text-white font-medium">swap</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/10"><svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>
                                        <span className="text-[11px] text-white font-medium">contacts</span>
                                    </div>
                                </div>
                                <div className="flex justify-center pt-2">
                                    <div className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/20 hover:bg-red-600 transition-colors cursor-pointer">
                                        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.36 7.46 6 12 6s8.66 2.36 11.71 5.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- WHATSAPP MOCK --- */}
                <div
                    className={cn(
                        "absolute transition-all duration-500 ease-in-out transform",
                        activeSystem === "whatsapp"
                            ? "opacity-100 translate-x-0 scale-100 z-10"
                            : "opacity-0 translate-x-8 scale-95 z-0 pointer-events-none"
                    )}
                >
                    <div className="relative mx-auto h-[600px] w-[300px] rounded-[3.5rem] bg-slate-950 p-2 shadow-2xl ring-1 ring-slate-900/10">
                        <div className="absolute inset-0 rounded-[3.5rem] ring-4 ring-slate-900/20 pointer-events-none"></div>
                        <div className="h-full w-full overflow-hidden rounded-[2.8rem] bg-[#0b141a] relative">
                            {/* WhatsApp Doodle Pattern Background */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10c0 5 5 5 5 10s-5 5-5 10 5 5 5 10-5 5-5 10M30 15c0 3 3 3 3 6s-3 3-3 6 3 3 3 6-3 3-3 6M50 5c0 4 4 4 4 8s-4 4-4 8 4 4 4 8-4 4-4 8M70 20c0 2 2 2 2 4s-2 2-2 4 2 2 2 4-2 2-2 4M90 10c0 5 5 5 5 10s-5 5-5 10 5 5 5 10-5 5-5 10' stroke='%23fff' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")` }}></div>

                            {/* Header */}
                            <div className="absolute top-0 w-full px-6 pt-10 flex flex-col items-center z-10">
                                <span className="text-white/60 text-[10px] font-medium flex items-center gap-1">
                                    <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z" /></svg>
                                    End-to-end Encrypted
                                </span>
                            </div>

                            {/* Group Member Grid */}
                            <div className="pt-20 px-4 grid grid-cols-2 gap-3 relative z-10">
                                {/* Humphrey - Card 1 */}
                                <div className="h-44 bg-[#232d36] rounded-xl border-[1.5px] border-[#ffa900] p-3 flex flex-col justify-between shadow-lg transform hover:scale-[1.02] transition-transform">
                                    <span className="text-[#ffa900] text-sm font-bold">Humphrey</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1c2a33] font-bold text-[10px]">H</div>
                                        <div className="flex items-end gap-[1px] h-4">
                                            {[...Array(6)].map((_, i) => (
                                                <div key={i} className="w-[1.5px] bg-[#ffa900]/60 rounded-full" style={{ height: `${20 + Math.random() * 80}%` }}></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* You - Card 2 */}
                                <div className="h-44 bg-[#232d36] rounded-xl border-[1.5px] border-[#00a8ff] p-3 flex flex-col justify-between shadow-lg transform hover:scale-[1.02] transition-transform">
                                    <span className="text-[#00a8ff] text-sm font-bold">You</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1c2a33] font-bold text-[10px]">Y</div>
                                        <div className="flex items-end gap-[1px] h-4">
                                            {[...Array(8)].map((_, i) => (
                                                <div key={i} className="w-[1.5px] bg-[#00a8ff] rounded-full animate-pulse" style={{ height: `${40 + Math.random() * 60}%` }}></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* The Dial AI - Card 3 */}
                                <div className="h-44 bg-[#232d36] rounded-xl border-[1.5px] border-[#ffa900] p-3 flex flex-col justify-between shadow-lg transform hover:scale-[1.02] transition-transform">
                                    <span className="text-[#ffa900] text-sm font-bold">The Dial AI</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-[#ffa900] flex items-center justify-center text-white ring-2 ring-white/20">
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" /></svg>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                                            <span className="text-[10px] font-bold text-orange-400">HOLD</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Controls */}
                            <div className="absolute bottom-0 w-full bg-[#1c2a33]/90 backdrop-blur-md rounded-t-[2.5rem] p-8 pb-10 flex items-center justify-around z-10 border-t border-white/5">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.66 9 5v6c0 1.66 1.34 3 3 3z" /><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" /></svg>
                                </div>
                                {/* Center Start/Merge Call - Red button is End Call in WA but we can keep it for the flow */}
                                <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white shadow-xl shadow-red-500/20 cursor-pointer hover:bg-red-600 active:scale-95 transition-all">
                                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.36 7.46 6 12 6s8.66 2.36 11.71 5.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" /></svg>
                                </div>
                            </div>

                            {/* Merge Prompt Overlay - Highlighted */}
                            <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-6">
                                <div className="mt-40 bg-[#1c2a33] rounded-2xl p-4 shadow-2xl border border-white/10 w-full transform translate-y-12 animate-bounce pointer-events-auto cursor-pointer active:scale-95 transition-transform" onClick={() => setActiveSystem('cell')}>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#00a884] flex items-center justify-center text-white shadow-lg">
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white text-xs font-bold leading-tight">Merge Dial AI into call</p>
                                            <p className="text-[#00a884] text-[10px]">Start recording & analysis</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- VOIP APP MOCK --- */}
                <div
                    className={cn(
                        "absolute transition-all duration-500 ease-in-out transform w-full max-w-[280px]",
                        activeSystem === "voip"
                            ? "opacity-100 translate-x-0 scale-100 z-10"
                            : "opacity-0 translate-x-8 scale-95 z-0 pointer-events-none"
                    )}
                >
                    <div className="overflow-hidden rounded-lg bg-white shadow-2xl ring-1 ring-slate-900/10 transition-shadow hover:shadow-cyan-500/20">
                        {/* Windows Title Bar */}
                        <div className="flex h-8 items-center justify-between bg-[#0073ae] px-3">
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded bg-white/20"></div>
                                <span className="text-xs text-white/90 font-medium tracking-tight">RingCentral Phone</span>
                            </div>
                            <div className="flex gap-2 opacity-80">
                                <div className="h-0.5 w-2.5 bg-white/60 self-center"></div>
                                <div className="h-2.5 w-2.5 border border-white/60"></div>
                                <div className="h-2.5 w-2.5 bg-white/60"></div>
                            </div>
                        </div>

                        {/* Browser Address Bar Mock */}
                        <div className="flex h-8 items-center bg-[#2e2e2e] px-3 border-b border-black/20">
                            <div className="text-xs text-white/60 font-mono tracking-tight">
                                <span className="text-white/40 opacity-75">about:</span>blank
                            </div>
                        </div>

                        {/* App Content */}
                        <div className="p-4 bg-white relative">
                            {/* Header Stats */}
                            <div className="flex items-center gap-3 mb-6 select-none">
                                <span className="text-sm font-medium text-slate-800 tracking-wide">00:08</span>
                                <div className="flex items-end gap-[2px] h-3 opacity-80">
                                    <div className="w-[2px] h-1 bg-slate-800"></div>
                                    <div className="w-[2px] h-2 bg-slate-800"></div>
                                    <div className="w-[2px] h-3 bg-slate-800"></div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-1 rounded border border-slate-200">HD</span>
                                    <svg className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" /></svg>
                                </div>
                            </div>

                            {/* Caller Info */}
                            <div className="flex gap-4 mb-4 items-start">
                                <div className="h-12 w-12 flex-shrink-0 rounded-full bg-[#005580] flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white">
                                    H
                                </div>
                                <div className="space-y-0.5">
                                    <h3 className="font-bold text-slate-900 text-lg leading-none">Humphrey</h3>
                                    <p className="text-xs text-slate-500 font-medium">(847) 414-3420</p>
                                    <div className="flex items-center gap-1.5 mt-1 bg-orange-50 px-2 py-0.5 rounded border border-orange-100 w-fit">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                                        <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">The Dial AI • HOLD</span>
                                    </div>
                                </div>
                            </div>

                            {/* Grid Controls */}
                            <div className="grid grid-cols-3 gap-y-6 gap-x-4 mb-8 px-2">
                                {/* Row 1 */}
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.66 9 5v6c0 1.66 1.34 3 3 3z" /><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Mute</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <div className="grid grid-cols-3 gap-[2px]">
                                            {[...Array(9)].map((_, i) => <div key={i} className="w-[3px] h-[3px] bg-slate-700 rounded-full"></div>)}
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Dialpad</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Audio</span>
                                </div>

                                {/* Row 2 - Highlights */}
                                <div className="relative flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="absolute -inset-2 rounded-full bg-orange-100 blur opacity-70 animate-pulse"></div>
                                    <div className="relative h-11 w-11 rounded-full bg-white border border-orange-200 flex items-center justify-center hover:bg-orange-50 transition-colors shadow-sm ring-1 ring-orange-100">
                                        <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                                    </div>
                                    <span className="relative z-10 text-[10px] text-orange-700 font-bold">Merge</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-4 h-4 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Hold</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Transfer</span>
                                </div>

                                {/* Row 3 */}
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <div className="h-4 w-4 rounded-full border-[1.5px] border-slate-700 flex items-center justify-center">
                                            <div className="h-1.5 w-1.5 rounded-full bg-slate-700"></div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Record</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6h-7.59l3.29-3.29L16 2l-4 4-4-4-.71.71L10.59 6H3a2 2 0 00-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8a2 2 0 00-2-2zm0 14H3V8h18v12zM12 5.5v2.5h2V5.5h-2z" /> <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Video</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform">
                                    <div className="h-11 w-11 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-100 transition-colors shadow-sm">
                                        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" /></svg>
                                    </div>
                                    <span className="text-[10px] text-slate-600 font-medium">Park</span>
                                </div>
                            </div>

                            {/* End Call Row */}
                            <div className="flex items-center justify-center relative pb-2">
                                <div className="h-16 w-16 rounded-full bg-[#ef3e36] flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-[#d32f2f] transition-all cursor-pointer transform active:scale-95">
                                    <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.36 7.46 6 12 6s8.66 2.36 11.71 5.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28-.79-.74-1.69-1.36-2.67-1.85-.33-.16-.56-.5-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" /></svg>
                                </div>
                                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                    <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-colors cursor-pointer border border-slate-100">
                                        <div className="flex gap-0.5">
                                            <div className="w-1 h-1 rounded-full bg-slate-400"></div>
                                            <div className="w-1 h-1 rounded-full bg-slate-400"></div>
                                            <div className="w-1 h-1 rounded-full bg-slate-400"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-center">
                                <span className="text-xs text-[#ef3e36] font-medium hover:underline cursor-pointer">Delete contact</span>
                            </div>

                        </div>
                    </div>
                </div>

                {/* --- PBX DESK PHONE MOCK --- */}
                <div
                    className={cn(
                        "absolute transition-all duration-500 ease-in-out transform w-full max-w-[320px]",
                        activeSystem === "pbx"
                            ? "opacity-100 translate-x-0 scale-100 z-10"
                            : "opacity-0 translate-x-8 scale-95 z-0 pointer-events-none"
                    )}
                >
                    <div className="bg-slate-800 rounded-lg p-3 shadow-2xl border-b-8 border-slate-900">
                        {/* Handset Top */}
                        <div className="h-4 bg-slate-700 rounded-t mb-2 mx-4 opacity-50"></div>

                        {/* Screen Bezel */}
                        <div className="bg-slate-900 p-4 rounded border border-slate-700 shadow-inner">
                            {/* Screen */}
                            <div className="bg-[#e8f4f8] h-[200px] w-full rounded border-2 border-slate-700 p-4 flex flex-col justify-between font-mono shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] relative overflow-hidden">
                                {/* Scanlines */}
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none"></div>

                                <div className="flex justify-between items-center border-b border-slate-300 pb-2 z-10">
                                    <span className="text-xs font-bold text-slate-800">EXT 204</span>
                                    <span className="text-xs text-slate-600">10:42 AM</span>
                                </div>
                                <div className="flex-1 flex flex-col items-center justify-center z-10">
                                    <div className="text-sm font-bold text-slate-800 mb-1">Cisco Systems</div>
                                    <div className="text-xl font-bold text-slate-900 tracking-wider">00:15</div>
                                </div>
                                <div className="space-y-1 z-10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <span className="text-xs font-bold text-slate-800">L1: Humphrey</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                        <span className="text-xs font-bold text-slate-800">L2: The Dial AI</span>
                                    </div>
                                </div>

                                {/* Soft Keys */}
                                <div className="flex justify-between pt-2 border-t border-slate-300 z-10">
                                    <span className="text-[10px] font-bold text-slate-900 px-2 bg-slate-200 rounded">Hold</span>
                                    <span className="text-[10px] font-bold text-white px-2 bg-slate-800 rounded">Conf</span>
                                    <span className="text-[10px] font-bold text-slate-900 px-2 bg-slate-200 rounded">Trans</span>
                                </div>
                            </div>
                        </div>

                        {/* Dial Pad Area Mock */}
                        <div className="grid grid-cols-4 gap-2 mt-4 px-2">
                            {/* Line Buttons */}
                            <div className="col-span-1 space-y-2">
                                <div className="h-8 w-full bg-slate-700/50 rounded flex items-center justify-center ring-1 ring-green-500/50 text-green-500 text-[10px] font-bold">L1</div>
                                <div className="h-8 w-full bg-slate-700/50 rounded flex items-center justify-center ring-1 ring-red-500/50 text-red-500 text-[10px] font-bold animate-pulse">L2</div>
                                <div className="h-8 w-full bg-slate-700/50 rounded"></div>
                            </div>
                            {/* Num Pad */}
                            <div className="col-span-3 grid grid-cols-3 gap-1.5">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((n) => (
                                    <div key={n} className="h-8 bg-slate-700 rounded shadow-sm border-b-2 border-slate-900 flex items-center justify-center text-slate-300 text-xs font-bold hover:bg-slate-600 cursor-pointer active:border-b-0 active:translate-y-[2px]">
                                        {n}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
