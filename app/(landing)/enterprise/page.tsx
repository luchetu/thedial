"use client";

import { useState } from "react";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function EnterprisePage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setTimeout(() => setSubmitted(true), 1000);
    };

    if (submitted) {
        return (
            <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center bg-slate-50 px-4 py-24 text-center">
                <div className="mb-6 rounded-full bg-blue-100 p-4 ring-1 ring-blue-600/20">
                    <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Message Sent!</h1>
                <p className="mt-4 max-w-lg text-lg text-slate-600">
                    Thank you for contacting our Enterprise team. An account representative will reach out to you within 24 hours.
                </p>
                <div className="mt-8">
                    <Link href="/" className="text-sm font-semibold text-primary hover:text-primary/80">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        TheDial for Enterprise
                    </h1>
                    <p className="mt-4 text-lg text-slate-600">
                        Scale your voice intelligence securely. Custom integrations, dedicated support, and advanced security controls for large organizations.
                    </p>
                </div>

                <div className="overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-900/5">
                    <div className="px-6 py-8 sm:p-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="first-name">First Name*</Label>
                                    <div className="mt-1">
                                        <Input id="first-name" name="first-name" type="text" required placeholder="Jane" />
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor="last-name">Last Name*</Label>
                                    <div className="mt-1">
                                        <Input id="last-name" name="last-name" type="text" required placeholder="Doe" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="email">Work Email*</Label>
                                    <div className="mt-1">
                                        <Input id="email" name="email" type="email" required placeholder="jane@company.com" />
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor="company">Company Name*</Label>
                                    <div className="mt-1">
                                        <Input id="company" name="company" type="text" required placeholder="Acme Inc." />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div>
                                    <Label htmlFor="company-size">Company Size*</Label>
                                    <div className="mt-1">
                                        <Select required>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select..." />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="201-500">201-500 employees</SelectItem>
                                                <SelectItem value="500-1000">500-1000 employees</SelectItem>
                                                <SelectItem value="1000-5000">1000-5000 employees</SelectItem>
                                                <SelectItem value="5000+">5000+ employees</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor="inquiry">What are you looking for?*</Label>
                                    <div className="mt-1">
                                        <Select required>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select..." />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="demo">Enterprise Demo</SelectItem>
                                                <SelectItem value="security">Security & Compliance</SelectItem>
                                                <SelectItem value="integration">Custom Integrations</SelectItem>
                                                <SelectItem value="pricing">Volume Pricing</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="details">How can we help your team?*</Label>
                                <div className="mt-1">
                                    <Textarea id="details" name="details" rows={4} required placeholder="Tell us about your organization's specific needs..." />
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center rounded-md border border-transparent bg-slate-900 py-3 px-4 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                                >
                                    Contact Sales
                                </button>
                            </div>

                            <p className="text-xs text-center text-slate-500 mt-4">
                                By submitting this form, you agree to our <Link href="/terms" className="underline hover:text-slate-900">Terms of Service</Link> and <Link href="/privacy" className="underline hover:text-slate-900">Privacy Policy</Link>.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
