import Link from "next/link";

export default function CTASection() {
    return (
        <section className="relative w-full overflow-hidden bg-slate-900 py-24">
            {/* Abstract Background Stars/Dots */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 h-1 w-1 rounded-full bg-white opacity-70"></div>
                <div className="absolute top-1/4 right-1/3 h-1.5 w-1.5 rounded-full bg-orange-400 opacity-50 shadow-[0_0_10px_rgba(253,117,62,0.5)]"></div>
                <div className="absolute bottom-1/3 left-1/4 h-1 w-1 rounded-full bg-white opacity-40"></div>
                <div className="absolute top-1/2 right-10 h-1 w-1 rounded-full bg-white opacity-60"></div>
                <div className="absolute bottom-10 left-1/3 h-1 w-1 rounded-full bg-white opacity-30"></div>
                <div className="absolute top-1/3 left-1/2 h-1 w-1 rounded-full bg-white opacity-50"></div>
                {/* Soft Gradient Glow */}
                <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-primary/20 blur-3xl"></div>
                <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-indigo-900/40 blur-3xl"></div>
            </div>

            <div className="relative mx-auto w-full max-w-4xl px-4 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl leading-tight">
                    Unlock the Insights Hidden <br /> in Your Conversations
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
                    Your phone system is holding valuable data. Start recording, transcribing, and analyzing every call today.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                        href="/auth/signup"
                        className="inline-flex min-w-[160px] items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-orange-600 hover:shadow-orange-500/40 hover:-translate-y-0.5"
                    >
                        Get Started
                    </Link>
                    <Link
                        href="/demo"
                        className="inline-flex min-w-[160px] items-center justify-center rounded-full border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-slate-800"
                    >
                        Request Demo
                    </Link>
                </div>
            </div>
        </section>
    );
}
