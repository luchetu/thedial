"use client";

import Link from "next/link";
import { Sparkles, ChevronRight, Home as HomeIcon, Building2, Users, MapPin, ClipboardCheck, MessageCircle, Smartphone, Database, CheckCircle2, Target } from "lucide-react";

export default function RealEstatePage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                            Record Every Deal <br />
                            <span className="text-primary">Without Changing Your Number</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                            The professional phone system powered by <strong>Universal Intelligence</strong>. Keep your existing phone and number. Just bridge our AI into any call to instantly record, transcribe, and extract deal-ready data.
                        </p>
                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link
                                href="/auth/signup"
                                className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                                Get Started
                            </Link>
                            <Link
                                href="/demo"
                                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
                            >
                                Request Demo
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Section: The "How it Works" for Agents - Slate Background */}
            <section className="py-24 bg-slate-50 border-y border-slate-100 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary">Designed for Mobile Agents</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Never Forget a Detail While On The Go
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            You live between showings and on your phone. Our <strong>Universal Intelligence</strong> ensures you capture every client requirement, negotiation detail, and showing feedback—turning raw audio into a property-ready treasury.
                        </p>
                    </div>

                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-orange-100">
                                        <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                                    </div>
                                    Keep Your Phone & Number
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Don't port your number. Works with any carrier, VoIP app (RingCentral, Zoom Phone), or legacy PBX. Simply tap "Add Call" and dial your specific Dial number, then "Merge Calls" to instantly start recording.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100">
                                        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    </div>
                                    Searchable Transcripts
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        "What was their budget again?" Search your entire call history by keyword. Find exactly what was said about the roof inspection or closing costs in seconds.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-green-100">
                                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                    </div>
                                    Auto-Sync to CRM
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Stop manual data entry. We automatically post call summaries, action items, and transcripts directly to Follow Up Boss, LionDesk, or Salesforce.
                                    </p>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* Deep-Dive Features: Professional Powerhouse - White Background */}
            <section className="w-full bg-white py-24">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="text-center mb-16 px-4">
                        <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Professional Powerhouse</h2>
                        <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl leading-tight">
                            Infrastructure for <br />
                            <span className="text-primary">High-Performance Agents</span>
                        </h3>
                        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                            The Dial transforms your voice conversations into a structured business treasury that grows with every deal.
                        </p>
                    </div>

                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* AI-Powered Property Search */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">AI-Powered Property Search</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Transform your call history into a searchable property archive. Use Ask AI to instantly tag calls by address, creating a chronological history of every negotiation for a specific listing.
                                </p>
                            </div>
                        </div>

                        {/* CRM Intelligence Export */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <ClipboardCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">CRM Intelligence Export</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    End manual note-taking for good. Automatically generate speaker-diarized transcripts and AI summaries ready to be exported directly into <strong>Follow Up Boss, LionDesk, or HubSpot</strong>.
                                </p>
                            </div>
                        </div>

                        {/* The Office Treasury */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <Users className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">The Office Treasury</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Turn the team's best calls into a training goldmine. Store successful listing presentations or objection-handling soundbites in a central, searchable library for the whole office.
                                </p>
                            </div>
                        </div>

                        {/* Native WhatsApp Capture */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <MessageCircle className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Native WhatsApp Capture</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    The first professional bridge for global clients. Securely record and transcribe WhatsApp voice calls using the same native 3-way bridge, ensuring crystalline audio quality for your international deals.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Browser Outbound Calling Section - Slate Background */}
            <section className="w-full bg-slate-50 py-24 border-y border-slate-100">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

                        <div className="flex flex-col space-y-8">
                            <div>
                                <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl mb-6 leading-tight">
                                    Call Leads from Your Browser <br />
                                    <span className="text-primary">with Your Known Number</span>
                                </h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Follow up with Zillow leads directly from your dashboard using the business Caller ID they already trust. No desk phone needed—just sync your contacts and dial.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">1</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Import Your Leads</h4>
                                        <p className="text-sm text-slate-500 mt-1">Sync contacts from Google, LionDesk, or Follow Up Boss so you're always ready to dial.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">2</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Call From Your Verified ID</h4>
                                        <p className="text-sm text-slate-500 mt-1">Select your Dial number or bring your own mobile number as Caller ID. Leads answer when they recognize the number.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">3</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">AI Joins Automatically</h4>
                                        <p className="text-sm text-slate-500 mt-1">Just dial. The Dial AI automatically bridges in to record, transcribe, and analyze the negotiation in real-time.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2">
                                <Link
                                    href="/auth/signup"
                                    className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
                                >
                                    Get Started
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50 ring-1 ring-slate-200">
                                {/* Browser Toolbar Mock */}
                                <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/50 px-4 py-3">
                                    <div className="flex gap-1.5">
                                        <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
                                        <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
                                        <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
                                    </div>
                                    <div className="ml-4 h-6 w-full max-w-xs rounded bg-white border border-slate-200"></div>
                                </div>

                                <div className="flex flex-col md:flex-row h-[400px]">
                                    {/* Left Panel: Active Call Interface */}
                                    <div className="flex-1 bg-white p-6 flex flex-col justify-between border-r border-slate-100">
                                        <div>
                                            <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                                </span>
                                                Live Call
                                            </div>
                                            <div className="mt-6">
                                                <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-semibold text-slate-600 mb-4">
                                                    JD
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900">John Doe</h3>
                                                <p className="text-sm text-slate-500">New Buyer Lead</p>
                                            </div>
                                            <div className="mt-6 p-3 rounded-lg bg-orange-50 border border-orange-100">
                                                <p className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-1">Caller ID Verified</p>
                                                <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                    +1 (512) 555-0199
                                                </p>
                                            </div>
                                        </div>

                                        {/* Call Controls */}
                                        <div className="flex gap-3 mt-6">
                                            <div className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                                            </div>
                                            <div className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>
                                            </div>
                                            <div className="ml-auto h-10 px-4 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 cursor-pointer">
                                                <svg className="h-5 w-5 transform rotate-135" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Panel: Live AI Transcript */}
                                    <div className="w-full md:w-[280px] bg-slate-50 p-6 flex flex-col">
                                        <div className="flex items-center justify-between mb-4">
                                            <h4 className="font-semibold text-slate-900 text-sm">Live Transcript</h4>
                                            <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">Recording</span>
                                        </div>

                                        <div className="flex-1 space-y-4 overflow-hidden relative">
                                            {/* Chat Bubbles */}
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    Looking for a 3bd/2ba in Austin?
                                                </div>
                                            </div>
                                            <div className="flex gap-2 flex-row-reverse">
                                                <div className="h-6 w-6 rounded-full bg-blue-100 flex-shrink-0"></div>
                                                <div className="bg-blue-50 p-2.5 rounded-lg rounded-tr-none border border-blue-100 text-xs text-slate-700">
                                                    Yes, budget is around $800k. Needs a pool.
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    Got it. When are you looking to move?
                                                </div>
                                            </div>

                                            {/* AI Insight Pop-up */}
                                            <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-700">
                                                <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-100 px-2 py-1.5 rounded-md shadow-sm">
                                                    <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                    <span className="text-[10px] font-medium text-purple-700">Budget: $800k | Needs Pool</span>
                                                </div>
                                            </div>

                                            {/* Fade out bottom overlay */}
                                            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-50 to-transparent"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ask AI Section - White Background */}
            <section className="w-full bg-white py-24">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                        {/* Left text */}
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl text-left mb-6">
                                Chat with Your Calls <br /><span className="text-primary">Instantly</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8">
                                Forgot exactly what the client said about the financing terms? Don't re-listen to the whole call. Just ask The Dial AI.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Summarize Deal Points</h4>
                                        <p className="text-slate-500 text-sm">"Summarize the buyer's contingencies and preferred closing date."</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Draft Follow-Up Emails</h4>
                                        <p className="text-slate-500 text-sm">"Draft a follow-up email to John confirming the showing for Tuesday at 2 PM."</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Extract Action Items</h4>
                                        <p className="text-slate-500 text-sm">"What documents did he say he would send over?"</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Right Visual - Chat Interface */}
                        <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 p-6 overflow-hidden relative">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-primary font-bold uppercase tracking-widest">
                                    <Sparkles className="h-3 w-3" /> Ask AI Active
                                </div>
                            </div>

                            <div className="space-y-6">
                                {/* User Question */}
                                <div className="flex gap-3 justify-end ml-12">
                                    <div className="bg-primary text-white p-3 rounded-2xl rounded-tr-none text-[11px] font-medium shadow-lg shadow-primary/20">
                                        "What was the buyer's budget and their main priority? Also tag this for 123 Main St."
                                    </div>
                                </div>

                                {/* AI Response */}
                                <div className="flex gap-3 mr-8">
                                    <div className="h-8 w-8 rounded-full bg-slate-800 flex-shrink-0 flex items-center justify-center border border-slate-700">
                                        <Sparkles className="h-4 w-4 text-primary" />
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700">
                                        <div className="space-y-3">
                                            <p className="text-[11px] text-slate-300 leading-relaxed">
                                                Based on the call with Jane Cooper:
                                            </p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="p-2 rounded-lg bg-slate-900 border border-slate-600">
                                                    <p className="text-[9px] text-slate-500 uppercase font-black">Budget</p>
                                                    <p className="text-[11px] font-bold text-white">$1.2M Cash</p>
                                                </div>
                                                <div className="p-2 rounded-lg bg-orange-950/30 border border-orange-500/30">
                                                    <p className="text-[9px] text-orange-500 uppercase font-black">Priority</p>
                                                    <p className="text-[11px] font-bold text-orange-200">School District</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 pt-1">
                                                <div className="px-2 py-0.5 rounded bg-primary/20 border border-primary/40 text-[9px] font-bold text-primary"># 123-Main-St</div>
                                                <div className="text-[9px] text-slate-500 italic">Tagged for property search</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Input Mockup */}
                                <div className="pt-4 border-t border-slate-800">
                                    <div className="bg-slate-950 border border-slate-800 rounded-full px-4 py-2 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-500">Ask a follow-up...</span>
                                        <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                                            <ChevronRight className="h-3 w-3 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
