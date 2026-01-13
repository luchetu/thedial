"use client";

import Link from "next/link";

export default function InsurancePage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                            Record Every Claim Consultation <br />
                            <span className="text-primary">Without Changing Your Number</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                            The phone system for top-performing insurance agencies. Keep your existing phone and number. Just merge TheDial into any claim call or policy review to instantly record, transcribe, and sync to your management system.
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

            {/* Feature Section: The "How it Works" for Insurance Professionals */}
            <section className="py-24 bg-slate-50 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-primary">Designed for Agency Productivity</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Elite Claims Accuracy & Documentation
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Your clients rely on you during their toughest moments. TheDial ensures you capture every damage detail, witness account, and policy preference without the distraction of manual notes.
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
                                    Keep Your Local Agency Number
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Don't port your agency number. Works with any carrier, VoIP (RingCentral, Zoom Phone), or legacy PBX. Simply "Add Call" to bridge The Dial into your consultation for instant claim documentation.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100">
                                        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                    </div>
                                    Searchable Claim History
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        "When did they say the leak started?" Search your entire call history by keyword. Instantly retrieve proof of statements and verbal authorizations in seconds during the claims process.
                                    </p>
                                </dd>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-green-100">
                                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                                    </div>
                                    Management System Sync
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">
                                        Automate your agency workflow. We sync claim summaries and action items directly to **Vertafore**, **Applied Systems**, or **EZLynx**.
                                    </p>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* Browser Outbound Calling Section - White Background */}
            <section className="w-full bg-white py-24">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

                        <div className="flex flex-col space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                                    Drive Renewals from Your Browser <br /> with Your Agency Number
                                </h2>
                                <p className="mt-4 text-lg text-slate-600">
                                    Perform proactive renewal reviews and quote follow-ups directly from your browser using your agency's Caller ID. Clients answer when they recognize your local agency identity.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">1</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Sync Your Book of Business</h4>
                                        <p className="text-sm text-slate-500 mt-1">Connect your AMS to instantly access policyholder numbers and renewal dates from your dashboard.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">2</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Verified Agency Caller ID</h4>
                                        <p className="text-sm text-slate-500 mt-1">Select your agency's main number as Caller ID. Maintain your local presence across every outreaches and follow-up.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">3</div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Insurance-Aware AI</h4>
                                        <p className="text-sm text-slate-500 mt-1">The Dial AI automatically extracts coverage gaps, life events, and risk updates for immediate system updating.</p>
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
                                                Active Claim
                                            </div>
                                            <div className="mt-6">
                                                <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-semibold text-slate-600 mb-4">
                                                    H
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900">Humphrey</h3>
                                                <p className="text-sm text-slate-500">Policyholder • Auto Claim</p>
                                            </div>
                                            <div className="mt-6 p-3 rounded-lg bg-orange-50 border border-orange-100">
                                                <p className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-1">Agency ID Verified</p>
                                                <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                    +1 (512) 555-0321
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
                                            <h4 className="font-semibold text-slate-900 text-sm">Claim Analysis</h4>
                                            <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">Recording</span>
                                        </div>

                                        <div className="flex-1 space-y-4 overflow-hidden relative">
                                            {/* Chat Bubbles */}
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    Can you confirm where the impact occurred?
                                                </div>
                                            </div>
                                            <div className="flex gap-2 flex-row-reverse">
                                                <div className="h-6 w-6 rounded-full bg-blue-100 flex-shrink-0"></div>
                                                <div className="bg-blue-50 p-2.5 rounded-lg rounded-tr-none border border-blue-100 text-xs text-slate-700">
                                                    It was a rear-end on the driver's side.
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                                                    Got it. And what was the approximate speed?
                                                </div>
                                            </div>

                                            {/* AI Insight Pop-up */}
                                            <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-700">
                                                <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-100 px-2 py-1.5 rounded-md shadow-sm">
                                                    <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                                    <span className="text-[10px] font-medium text-purple-700">Impact: Rear-end | Driver's Side</span>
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

            {/* Ask AI Section - Slate 50 Background */}
            <section className="w-full bg-slate-50 py-24 border-y border-slate-100">
                <div className="mx-auto w-full max-w-6xl px-4">
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                        {/* Left text */}
                        <div>
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl text-left mb-6">
                                Review Claim Details <br /><span className="text-primary">Instantly</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8">
                                Can't recall exactly what the witness said about the weather conditions during the incident? Don't re-listen to the whole call. Just ask The Dial AI.
                            </p>

                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Summarize Incident Statements</h4>
                                        <p className="text-slate-500 text-sm">"Summarize the policyholder's account of the event and any witness names mentioned."</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className="flex-none pt-1">
                                        <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900">Draft Renewal Summaries</h4>
                                        <p className="text-slate-500 text-sm">"Draft a summary of the renewal review identifying potential gaps in umbrella coverage."</p>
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
                                        <p className="text-slate-500 text-sm">"What documents did the client say they would upload to the portal?"</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Right Visual - Chat Interface */}
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Ask AI Assistant</h3>
                                    <p className="text-xs text-slate-500">Agency Intelligence Mode</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex gap-3 justify-end">
                                    <div className="bg-primary text-white px-4 py-2 rounded-2xl rounded-tr-none text-sm">
                                        What was the exact location and time of the rear-end incident?
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="h-8 w-8 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center">
                                        <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                                    </div>
                                    <div className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl rounded-tl-none text-sm text-slate-700">
                                        <p className="font-semibold mb-1 text-slate-900">Incident analysis:</p>
                                        <ul className="list-disc list-inside space-y-1 ml-1">
                                            <li><strong>Location:</strong> Intersection of 5th and Main.</li>
                                            <li><strong>Time:</strong> Approximately 2:45 PM on Tuesday.</li>
                                            <li><strong>Witness:</strong> A pedestrian named Sarah was mentioned.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <div className="relative">
                                    <input type="text" placeholder="Ask about the claim..." className="w-full bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                                    <button className="absolute right-1 top-1 h-8 w-8 bg-primary rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors">
                                        <svg className="w-4 h-4 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
