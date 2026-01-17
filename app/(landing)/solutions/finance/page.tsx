"use client";

import Link from "next/link";
import { Sparkles, ChevronRight, Briefcase, Landmark, ShieldCheck, PieChart, ClipboardCheck, MessageCircle, Smartphone, Database, CheckCircle2, Target, SearchCode, FileSearch, TrendingUp } from "lucide-react";

export default function FinancePage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                            Record Every Wealth Consultation <br />
                            <span className="text-primary">Without Changing Your Number</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                            The phone system for top-performing financial advisors. Keep your existing phone and number. Just merge TheDial into any client call to instantly record, transcribe, and sync to your wealth management CRM.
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

            {/* Feature Section: The "How it Works" for Advisors - Slate Background */}
            <section className="py-24 bg-slate-50 border-y border-slate-100 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary">Designed for Wealth Management</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Elite Compliance & Accuracy
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Your clients trust you with their future. TheDial ensures you capture every investment preference, risk profile, and estate planning detail without the friction of manual note-taking.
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
                                    Keep Your Established Number
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Don't port your business number. Works with any carrier, VoIP (RingCentral, Zoom Phone), or legacy PBX. Simply "Add Call" to bridge The Dial into your consultation for instant compliance.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100">
                                        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    </div>
                                    Audit-Ready Transcripts
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        "Did they authorize the reallocation?" Search your entire call history by keyword. Instantly retrieve proof of authorization and verbal investment instructions in seconds.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-green-100">
                                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                    </div>
                                    Advisory Stack Sync
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Automate your book management. We sync advisor summaries and action items directly to **eMoney**, **Envestnet**, or **Salesforce Financial Services Cloud**.
                                    </p>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>            {/* Deep-Dive Features: Finance Powerhouse - White Background */}
            <section className="w-full bg-white py-24">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="text-center mb-16 px-4">
                        <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Finance Powerhouse</h2>
                        <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl leading-tight">
                            Infrastructure for <br />
                            <span className="text-primary">High-Performance Wealth Firms</span>
                        </h3>
                        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                            The Dial transforms client consultations into a structured financial archive that ensures compliance and portfolio accuracy.
                        </p>
                    </div>

                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* AI-Powered Compliance Search */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">AI-Powered Compliance Search</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Transform advisory history into a searchable compliance archive. Use Ask AI to instantly tag calls by ticker symbol or allocation preference, creating a chronological audit trail.
                                </p>
                            </div>
                        </div>

                        {/* Wealth Stack Synchronization */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <ClipboardCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Wealth Stack Synchronization</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    End manual trade logging for good. Automatically generate speaker-diarized transcripts and meeting summaries ready to be exported directly into <strong>eMoney, Envestnet, or Salesforce Financial Services</strong>.
                                </p>
                            </div>
                        </div>

                        {/* Institutional Treasury */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <Landmark className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Institutional Treasury</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Turn the firm's best client interactions into a training goldmine. Store successful HNW prospecting or objection-handling soundbites in a central, searchable library.
                                </p>
                            </div>
                        </div>

                        {/* Mobile Advice Capture */}
                        <div className="flex gap-6 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex-none h-12 w-12 rounded-2xl bg-orange-100 flex items-center justify-center text-primary">
                                <Smartphone className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Mobile Advice Capture</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    Capture specialized advice on the go. Securely record and transcribe after-hours portfolio updates or weekend check-ins using our native mobile bridge, ensuring audit-ready accuracy everywhere.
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
                                <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                                    Prospect & Advise from Your Browser <br /> with Your Office Number
                                </h2>
                                <p className="mt-4 text-lg text-slate-600">
                                    Perform HNW prospecting and client reviews directly from your browser using your office’s Caller ID. High-net-worth clients answer when they recognize your firm's identity.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">1</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Sync Your Book of Business</h4>
                                        <p className="text-sm text-slate-500 mt-1">Connect your advisor stack to instantly access client numbers and portfolio details from your dashboard.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">2</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Institutional Caller ID</h4>
                                        <p className="text-sm text-slate-500 mt-1">Select your office or firm number as Caller ID. Maintain professional branding across every outreach and follow-up.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">3</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Finance-Optimized AI</h4>
                                        <p className="text-sm text-slate-500 mt-1">The Dial AI automatically extracts allocation preferences, client sentiment, and life events for immediate CRM updating.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2">
                                <Link
                                    href="/auth/signup"
                                    className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all"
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
                                                Active Advice
                                            </div>
                                            <div className="mt-6">
                                                <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-semibold text-slate-600 mb-4">
                                                    H
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900">Humphrey</h3>
                                                <p className="text-sm text-slate-500">Wealth Client • Portfolio Review</p>
                                            </div>
                                            <div className="mt-6 p-3 rounded-lg bg-orange-50 border border-orange-100">
                                                <p className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-1">Firm ID Verified</p>
                                                <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                    +1 (212) 555-0888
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
                                            <h4 className="font-semibold text-slate-900 text-sm">Advice Analysis</h4>
                                            <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">Compliance Ready</span>
                                        </div>

                                        <div className="flex-1 space-y-4 overflow-hidden relative">
                                            {/* Chat Bubbles */}
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    I'm thinking about increasing my tech exposure.
                                                </div>
                                            </div>
                                            <div className="flex gap-2 flex-row-reverse">
                                                <div className="h-6 w-6 rounded-full bg-blue-100 flex-shrink-0"></div>
                                                <div className="bg-blue-50 p-2.5 rounded-lg rounded-tr-none border border-blue-100 text-xs text-slate-700">
                                                    Authorized. Move 5% from bonds to QQQ.
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    Perfect. Execute that for my IRA too.
                                                </div>
                                            </div>

                                            {/* AI Insight Pop-up */}
                                            <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-700">
                                                <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-100 px-2 py-1.5 rounded-md shadow-sm">
                                                    <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                    <span className="text-[10px] font-medium text-purple-700">Instruction: Authorized 5% Reallocation</span>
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
                                Review Advisor Advice <br /><span className="text-primary">Instantly</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8">
                                Can't recall the specific tax-loss harvesting strategy discussed? Don't re-listen to the whole review. Just ask The Dial AI.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Summarize Investment Changes</h4>
                                        <p className="text-slate-500 text-sm">"Summarize the client's allocation changes and any risk tolerance updates."</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Draft Meeting Minutes</h4>
                                        <p className="text-slate-500 text-sm">"Draft a formal summary of today's review for the client's annual portfolio report."</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Extract Regulatory Action Items</h4>
                                        <p className="text-slate-500 text-sm">"What KYC documents did the client say are out of date?"</p>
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
                                        "What specific tickers was Humphrey interested in adding? Tag for reallocation."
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
                                                Based on the portfolio review with Humphrey:
                                            </p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="p-2 rounded-lg bg-slate-900 border border-slate-600">
                                                    <p className="text-[9px] text-slate-500 uppercase font-black">Tickers</p>
                                                    <p className="text-[11px] font-bold text-white">QQQ, MSFT, VTI</p>
                                                </div>
                                                <div className="p-2 rounded-lg bg-orange-950/30 border border-orange-500/30">
                                                    <p className="text-[9px] text-orange-500 uppercase font-black">Allocation</p>
                                                    <p className="text-[11px] font-bold text-orange-200">15% Growth</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 pt-1">
                                                <div className="px-2 py-0.5 rounded bg-primary/20 border border-primary/40 text-[9px] font-bold text-primary"># Reallocation-Review</div>
                                                <div className="text-[9px] text-slate-500 italic">Tagged for compliance review</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Input Mockup */}
                                <div className="pt-4 border-t border-slate-800">
                                    <div className="bg-slate-950 border border-slate-800 rounded-full px-4 py-2 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-500">Ask about client review...</span>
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
