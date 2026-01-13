import Link from "next/link";
import PhoneSystemSlider from "../../components/landing/PhoneSystemSlider";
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


      {/* Features Section - User Journey Story - Light Slate Background */}
      <section className="w-full bg-slate-50 py-24 border-y border-slate-100">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 lg:items-center">

            {/* Left Column: Story Steps */}
            <div className="flex flex-col justify-center space-y-8">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Your Phone System, <br />
                <span className="text-primary">Reimagined for AI</span>
              </h2>

              <p className="text-lg text-slate-600 max-w-lg">
                The Dial works with your existing setup. Whether you use an iPhone, Android, RingCentral, Zoom Phone, or a legacy PBX—if you can merge a call, you can use The Dial.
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

      {/* Browser Outbound Calling Section - White Background */}
      <section className="w-full bg-white py-24">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

            <div className="flex flex-col space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  Call from Your Browser <br /> with Your Known Number
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                  Reach clients directly from your dashboard using the business Caller ID they already trust. No desk phone needed—just sync your contacts and dial.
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

      {/* Capabilities Section - Light Background */}
      <section className="w-full bg-slate-50 py-24 border-y border-slate-100">
        <div className="mx-auto w-full max-w-6xl px-4">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl text-left">
              Everything You Need <br /> to Manage Your Calls
            </h2>
          </div>

          {/* Grid */}
          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {/* Item 1 */}
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Automated Transcripts</h3>
              <p className="text-slate-600 leading-relaxed">
                Get accurate, speaker-diarized transcripts for every call instantly. Search through history to find exactly what was said.
              </p>
            </div>

            {/* Item 2 */}
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">AI Summaries & Action Items</h3>
              <p className="text-slate-600 leading-relaxed">
                Stop taking notes. The Dial automatically generates concise summaries and extracts next steps from every conversation.
              </p>
            </div>

            {/* Item 3 */}
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Sentiment Analysis</h3>
              <p className="text-slate-600 leading-relaxed">
                Track customer satisfaction trends over time. Identify at-risk accounts or successful sales calls automatically.
              </p>
            </div>

            {/* Item 4 */}
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Team Channels</h3>
              <p className="text-slate-600 leading-relaxed">
                Organize calls by department or project. Share winning sales pitches or critical support issues with the whole team.
              </p>
            </div>

            {/* Item 5 */}
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">CRM Integration</h3>
              <p className="text-slate-600 leading-relaxed">
                Seamlessly sync call logs, recordings, and notes to HubSpot, Salesforce, or Pipedrive. Keep your records up to date.
              </p>
            </div>
            <div>
              <div className="mb-4 text-slate-900">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-bold text-slate-900">Share Soundbites</h3>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
                  Coming Soon
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Clip important moments from calls into easily shareable audio snippets. Perfect for training or bug reporting.
              </p>
            </div>
          </div>
        </div>
      </section>



    </div >
  );
}
