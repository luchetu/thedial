"use client";

import Link from "next/link";
import { Home as HomeIcon, Building2, Scale, ShieldCheck, HeartPulse, ArrowRight } from "lucide-react";

const solutions = [
    {
        title: "Real Estate",
        description: "Capture every showing feedback, buyer requirement, and negotiation detail. Turn calls into property-ready data.",
        icon: HomeIcon,
        href: "/solutions/real-estate",
        color: "text-orange-600",
        bg: "bg-orange-50",
    },
    {
        title: "Finance & Wealth",
        description: "Securely record advisor consultations. Extract risk profiles, investment goals, and compliance data automatically.",
        icon: Building2,
        href: "/solutions/finance",
        color: "text-blue-600",
        bg: "bg-blue-50",
    },
    {
        title: "Legal",
        description: "Transcribe witness statements and client consults with crystalline fidelity. Searchable, secure, and privileged.",
        icon: Scale, // Fallback if Gavel isn't available, Scale is good for Legal
        href: "/solutions/legal",
        color: "text-indigo-600",
        bg: "bg-indigo-50",
    },
    {
        title: "Insurance",
        description: "Process claims faster. Record statements and extract damage details, policy numbers, and timelines instantly.",
        icon: ShieldCheck,
        href: "/solutions/insurance",
        color: "text-emerald-600",
        bg: "bg-emerald-50",
    },
    {
        title: "Healthcare",
        description: "Focus on the patient, not the notes. HIPAA-compliant recording and summarization for care coordination.",
        icon: HeartPulse,
        href: "/solutions/healthcare",
        color: "text-rose-600",
        bg: "bg-rose-50",
    },
];

export default function SolutionsPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative py-20 lg:py-32 overflow-hidden">
                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl mb-6">
                        Built for <span className="text-primary">Your Industry</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 mb-10">
                        The Dial's Universal Intelligence adapts to your specific workflow.
                        Choose your industry to see how we transform your voice conversations into business value.
                    </p>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="pb-24 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {solutions.map((solution) => (
                            <Link
                                key={solution.title}
                                href={solution.href}
                                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-slate-300"
                            >
                                <div>
                                    <div className={`h-12 w-12 rounded-xl ${solution.bg} flex items-center justify-center ${solution.color} mb-6`}>
                                        <solution.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                                        {solution.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {solution.description}
                                    </p>
                                </div>

                                <div className="mt-8 flex items-center text-sm font-semibold text-primary">
                                    Explore Solution <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
