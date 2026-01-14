import Link from "next/link";
import PhoneSystemSlider from "../../components/landing/PhoneSystemSlider";
import { Home as HomeIcon, Building2, Key, MousePointerClick, ChevronRight, Target, Sparkles, Users, MessageCircle, Smartphone, ShieldCheck, Database, CheckCircle2, MapPin, Coins, ClipboardCheck } from "lucide-react";
// import SlidingLogos from "@/components/landing/SlidingLogos";

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col bg-background font-sans">

      {/* Hero Section - White Background */}
      <section className="w-full bg-white pt-8 md:pt-10 pb-10 md:pb-12">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="flex flex-col items-center text-center">
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Bring AI into Your Work and Business Calls
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">
              Record, transcribe, summarize, and analyze your phone calls without changing the way you call. Turn every conversation into actionable data and searchable insights instantly.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:opacity-90 min-w-[150px]"
              >
                Get Started
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80 min-w-[150px]"
              >
                Request Demo
              </Link>
            </div>
          </div>

          <div className="mt-16 w-full px-4 md:mt-24">
            <div className="relative mx-auto max-w-5xl rounded-2xl bg-gradient-to-b from-gray-900 to-black p-2 ring-1 ring-gray-800 sm:p-4 md:rounded-3xl lg:p-6">
              <div className="overflow-hidden rounded-xl border border-gray-800 bg-black/50 shadow-2xl md:rounded-2xl">
                <img
                  src="/dashboard-preview.png"
                  alt="The Dial Dashboard Interface"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Glow effects */}
              <div className="absolute -top-20 left-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 bg-orange-500/20 blur-[100px]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SOLUTION: UNIFIED CALL MEMORY (The Happy Path) - Slate Background */}
      <section className="w-full bg-slate-50 py-24 border-y border-slate-100 overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            {/* Left side: Feature List */}
            <div className="max-w-2xl">
              <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">The Happy Solution</h2>
              <h3 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl mb-8 leading-tight">
                High Quality Call <br />
                <span className="text-primary">Transcription & Memory</span>
              </h3>

              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
                {/* Feature 1 */}
                <div className="group">
                  <div className="mb-4 h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Trusted Native Identity</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Keep your professional number and native dialer. No "Spam" labels, no number porting, and zero loss of your established business identity.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="group">
                  <div className="mb-4 h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Native Participant Bridging</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Add the AI to any call just like a second participant. Use your native "Merge" button to bridge the AI into the conversation for instant, studio-quality memory without PINs or complex setup.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="group">
                  <div className="mb-4 h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Database className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Crystalline Fidelity</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Network-level capture ensures studio-quality audio. Say goodbye to buggy Bluetooth attachments and muffled hardware recorders.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="group">
                  <div className="mb-4 h-10 w-10 rounded-xl bg-orange-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Instant Searchable Memory</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Every word is indexed and ready seconds after you hang up. Find exactly what was said and sync it directly to your central database.
                  </p>
                </div>
              </div>

              <div className="mt-12">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:opacity-90 transition-all hover:-translate-y-0.5"
                >
                  Get Started <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right side: Mockup */}
            <div className="relative lg:ml-8">
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 ring-1 ring-slate-900/5 max-w-lg mx-auto">
                {/* Transcript Header */}
                <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                  <h5 className="font-bold text-slate-900 text-sm">Transcript</h5>
                  <div className="flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                    <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                    <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                  </div>
                </div>

                {/* Transcript Content */}
                <div className="p-8 space-y-8 max-h-[500px] overflow-y-auto custom-scrollbar">
                  {/* Speaker 1 */}
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-orange-100 flex-shrink-0 flex items-center justify-center text-primary font-bold text-xs">JD</div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">James Dalton</span>
                        <span className="text-[10px] text-slate-400">00:12</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        I need to confirm the closing date for the 742 Evergreen property. Are we still on for the 15th?
                      </p>
                    </div>
                  </div>

                  {/* Speaker 2 */}
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex-shrink-0 flex items-center justify-center text-blue-600 font-bold text-xs">SS</div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">Sarah Smith</span>
                        <span className="text-[10px] text-slate-400">00:45</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Yes, James. I've double-checked the contracts. No issues on our end, but let's confirm the wiring details tomorrow morning.
                      </p>
                    </div>
                  </div>

                  {/* AI Insight Overlay */}
                  <div className="relative p-5 rounded-2xl bg-purple-50 border border-purple-100 backdrop-blur-sm animate-in slide-in-from-bottom-4 duration-700">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      <span className="text-[11px] font-bold text-purple-700 uppercase tracking-tighter">AI Action Item Detected</span>
                    </div>
                    <p className="text-sm text-slate-700 font-medium leading-relaxed">
                      Follow up with Sarah Smith regarding wiring details before EOD tomorrow.
                    </p>
                  </div>

                  {/* Speaker 1 again */}
                  <div className="flex gap-4 opacity-40">
                    <div className="h-10 w-10 rounded-full bg-orange-100 flex-shrink-0 flex items-center justify-center text-primary font-bold text-xs">JD</div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs text-slate-500">James Dalton</span>
                        <span className="text-[10px] text-slate-300">01:05</span>
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-1">
                        Perfect, I appreciate the quick update. I'll make a note of that...
                      </p>
                    </div>
                  </div>
                </div>

                {/* Fade out bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-12 -right-12 h-64 w-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-12 -left-12 h-64 w-64 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section - User Journey Story - White Background */}
      <section className="w-full bg-white py-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 lg:items-center">

            {/* Left Column: Story Steps */}
            <div className="flex flex-col justify-center space-y-8">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                How it <span className="text-primary">Works</span>
              </h2>

              <p className="text-lg text-slate-600 max-w-lg">
                Connect AI to the phone you already use. No complex setup—just bridge The Dial into any conversation and watch the results happen.
              </p>

              <div className="space-y-8 pt-4">
                <div className="flex gap-4">
                  <div className="flex-none">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-primary">
                      <span className="font-bold text-xl">1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-slate-900">Get Your Number</h3>
                    <p className="text-slate-500 mt-1">Purchase a dedicated Dial number in seconds. Your new reliable business line.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-none">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-primary">
                      <span className="font-bold text-xl">2</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-slate-900">Dial AI Into Your Call</h3>
                    <p className="text-slate-500 mt-1">
                      Just add your Dial number to any ongoing or incoming WhatsApp or PSTN call. It joins just like a normal participant—silently recording and analyzing in the background.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-none">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-primary">
                      <span className="font-bold text-xl">3</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl text-slate-900">Chat with Your Calls</h3>
                    <p className="text-slate-500 mt-1">Instantly access transcripts and use "Ask AI" to query details, summarize deals, or draft follow-ups.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
                  Start Your Journey →
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Phone Slider */}
            <div className="relative flex items-center justify-center">
              <PhoneSystemSlider />

              {/* Decorative Elements */}
              <div className="absolute -right-12 top-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-orange-100/40 mix-blend-multiply blur-[80px] animate-pulse" />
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
                <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">The Command Center</h2>
                <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl mb-6 leading-tight">
                  Desktop Productivity <br />
                  <span className="text-primary">For High-Volume Leads</span>
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Seamlessly transition from mobile capture to your desk. Reach clients directly from your dashboard using the shared business identity they already trust.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">1</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Import Your Contacts</h4>
                    <p className="text-sm text-slate-500 mt-1">Sync contacts from Google or your CRM so you're always ready to dial.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">2</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Call From Your Known Number</h4>
                    <p className="text-sm text-slate-500 mt-1">Select your Dial number or bring your own phone number as Caller ID. Clients answer when they recognize the number.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-900">3</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">AI Joins Automatically</h4>
                    <p className="text-sm text-slate-500 mt-1">Just dial. The Dial AI automatically bridges in to record, transcribe, and analyze the conversation in real-time.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/dashboard/calls/new"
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
                        Live Call
                      </div>
                      <div className="mt-6">
                        <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-semibold text-slate-600 mb-4">
                          SM
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Sarah Miller</h3>
                        <p className="text-sm text-slate-500">VP of Operations, Acme Corp</p>
                      </div>
                      <div className="mt-6 p-3 rounded-lg bg-orange-50 border border-orange-100">
                        <p className="text-xs font-semibold text-orange-800 uppercase tracking-wider mb-1">Caller ID Verified</p>
                        <p className="text-sm font-medium text-slate-900 flex items-center gap-2">
                          <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                          +1 (415) 555-0123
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
                          Hi this is Sarah, calling about the renewal?
                        </div>
                      </div>
                      <div className="flex gap-2 flex-row-reverse">
                        <div className="h-6 w-6 rounded-full bg-blue-100 flex-shrink-0"></div>
                        <div className="bg-blue-50 p-2.5 rounded-lg rounded-tr-none border border-blue-100 text-xs text-slate-700">
                          Hey Sarah! Yes, I have the new contract details right here.
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <div className="h-6 w-6 rounded-full bg-slate-200 flex-shrink-0"></div>
                        <div className="bg-white p-2.5 rounded-lg rounded-tl-none border border-slate-200 shadow-sm text-xs text-slate-600">
                          Great, can we confirm the user count is updated to 50?
                        </div>
                      </div>

                      {/* AI Insight Pop-up */}
                      <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-700">
                        <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-100 px-2 py-1.5 rounded-md shadow-sm">
                          <svg className="w-3 h-3 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                          <span className="text-[10px] font-medium text-purple-700">Action Item Detected: Update seat count</span>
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

      {/* Industries Section - Premium Grid - White Background */}
      <section className="w-full bg-white py-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="text-center mb-20">
            <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Solutions by Industry</h2>
            <h3 className="text-4xl font-bold text-slate-900 md:text-5xl">Built for Your Workflow</h3>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you're a solo agent or a national brokerage, The Dial organizes your most important asset: your conversations.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Featured: Universal Intelligence */}
            <div className="lg:col-span-12 bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-200 overflow-hidden relative group">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                    <Sparkles className="h-4 w-4" /> Universal Intelligence
                  </div>
                  <h4 className="text-3xl font-bold text-slate-900 leading-tight">
                    One Platform. <br />
                    <span className="text-primary">Infinite Industry Use-Cases.</span>
                  </h4>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Recording is just the beginning. Use <strong>Ask AI</strong> to extract exactly what your business needs—from property budgets to legal case summaries.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <HomeIcon className="h-5 w-5" />
                      </div>
                      <h5 className="font-bold text-slate-900">Real Estate</h5>
                      <p className="text-sm text-slate-500">"What was the buyer's budget and preferred property?"</p>
                    </div>
                    <div className="space-y-3">
                      <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <h5 className="font-bold text-slate-900">Legal & Finance</h5>
                      <p className="text-sm text-slate-500">"Summarize the client's witness statement for a brief."</p>
                    </div>
                  </div>
                  <div className="pt-4 flex items-center gap-4">
                    <Link
                      href="/auth/signup"
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                    >
                      Build Your Workflow
                    </Link>
                    <Link
                      href="/solutions"
                      className="text-sm font-bold text-slate-900 hover:text-primary transition-colors"
                    >
                      Explore Solutions &rarr;
                    </Link>
                  </div>
                </div>

                <div className="relative">
                  <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl transform lg:rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-4 w-4 rounded-full bg-red-500"></div>
                        <div className="h-4 w-4 rounded-full bg-yellow-500"></div>
                        <div className="h-4 w-4 rounded-full bg-green-500"></div>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-primary font-bold uppercase tracking-widest">
                        <Sparkles className="h-3 w-3" /> Ask AI Active
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* User Question */}
                      <div className="flex gap-3 justify-end ml-12">
                        <div className="bg-primary p-3 rounded-2xl rounded-tr-none text-white text-[11px] font-medium shadow-lg shadow-primary/20">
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
                        <div className="bg-slate-900 border border-slate-700 rounded-full px-4 py-2 flex items-center justify-between">
                          <span className="text-[10px] text-slate-500">Ask a follow-up...</span>
                          <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                            <ChevronRight className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Industry Tab Overlays */}
                  <div className="absolute -top-8 -right-4 bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-xl p-2 flex flex-col gap-2">
                    <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center text-white"><HomeIcon className="h-4 w-4" /></div>
                    <div className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500"><Building2 className="h-4 w-4" /></div>
                    <div className="h-8 w-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500"><Users className="h-4 w-4" /></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Other industries coming soon */}
            <div className="lg:col-span-4 bg-white/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-center items-center text-center opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <Coins className="h-12 w-12 text-slate-400 mb-4" />
              <h5 className="font-bold text-slate-900">Finance & Private Wealth</h5>
              <p className="text-sm text-slate-500 mt-2">Securely record advisor consultations and use Ask AI to extract investment goals and risk profiles for your records.</p>
            </div>
            <div className="lg:col-span-4 bg-white/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-center items-center text-center opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <Key className="h-12 w-12 text-slate-400 mb-4" />
              <h5 className="font-bold text-slate-900">Property Management</h5>
              <p className="text-sm text-slate-500 mt-2">Document every tenant and vendor call. Automatically extract maintenance requests, repair quotes, and timelines with AI.</p>
            </div>
            <div className="lg:col-span-4 bg-white/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-center items-center text-center opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <ShieldCheck className="h-12 w-12 text-slate-400 mb-4" />
              <h5 className="font-bold text-slate-900">Insurance</h5>
              <p className="text-sm text-slate-500 mt-2">Capture claims calls with crystalline fidelity. Use AI to extract damage reports, policy numbers, and next steps in seconds.</p>
            </div>
          </div>
        </div>
      </section>



      {/* Professional Powerhouse Section - Deep Dive for Teams - Slate Background */}
      <section className="w-full bg-slate-50 py-24 border-y border-slate-100">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="text-center mb-16 px-4">
            <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Professional Powerhouse</h2>
            <h3 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl leading-tight">
              Infrastructure for <br />
              <span className="text-primary">High-Performance Teams</span>
            </h3>
            <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              The Dial doesn't just record calls—it transforms your voice conversations into a structured business treasury that grows with every deal.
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


      {/* Capabilities Section - White Background */}
      <section className="w-full bg-white py-24 border-b border-slate-100">
        <div className="mx-auto w-full max-w-6xl px-4">
          {/* Section Header */}
          <div className="mb-20">
            <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Platform Utility</h2>
            <h3 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl text-left">
              High-Fidelity Infrastructure <br /> for Every Conversation
            </h3>
          </div>

          {/* Grid */}
          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {/* Item 1 */}
            <div>
              <div className="mb-4 text-slate-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Automated Transcripts</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Get accurate, speaker-diarized transcripts for every call instantly. Search through history to find exactly what was said.
              </p>
            </div>

            {/* Item 2 */}
            <div>
              <div className="mb-4 text-slate-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">AI Summaries & Action Items</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Stop taking notes. The Dial automatically generates concise summaries and extracts next steps from every conversation.
              </p>
            </div>

            {/* Item 3 */}
            <div>
              <div className="mb-4 text-slate-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Sentiment Analysis</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Track customer satisfaction trends over time. Identify at-risk accounts or successful sales calls automatically.
              </p>
            </div>

            {/* Item 4 - Utility replace */}
            <div>
              <div className="mb-4 text-slate-400">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Secure Business Archive</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Every call is encrypted and stored in a searchable vault. Keep years of business history accessible and compliant for your internal audit needs.
              </p>
            </div>

            {/* Item 5 - Utility replace */}
            <div>
              <div className="mb-4 text-slate-400">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Crystalline Audio Quality</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Network-level capture bypasses Bluetooth issues and hardware noise, delivering studio-quality audio for perfect transcription and analysis.
              </p>
            </div>
            {/* Item 6 */}
            <div>
              <div className="mb-4 text-slate-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-base font-bold text-slate-900">Share Soundbites</h3>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-400">
                  Coming Soon
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Clip important moments from calls into easily shareable audio snippets. Perfect for training or bug reporting.
              </p>
            </div>
          </div>
        </div>
      </section>



    </div >
  );
}
