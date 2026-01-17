'use client';

import { Zap, Check, Phone, Sparkles, Database, MessageSquare, Clock, ShieldCheck, Search, Users, Brain, Activity, Globe, MapPin, ClipboardCheck, MessageCircle, Smile, Smartphone, Target, HomeIcon, Building2, Shield, Coins, BarChart3 } from "lucide-react";
import Link from 'next/link';
import { useState } from 'react';

export default function PricingPage() {
    const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

    // Calculate prices based on billing period
    const getPrice = (monthlyPrice: number) => {
        if (billingPeriod === 'annual') {
            return Math.floor(monthlyPrice * 0.8); // 20% discount
        }
        return monthlyPrice;
    };
    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
            {/* Hero Section */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
                        Simple, transparent pricing
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
                        Record, transcribe, and analyze your calls with AI. Choose the plan that fits your needs.
                    </p>

                    {/* Billing Toggle */}
                    <div className="inline-flex items-center gap-3 bg-slate-100 rounded-full p-1.5">
                        <button
                            onClick={() => setBillingPeriod('monthly')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all ${billingPeriod === 'monthly'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingPeriod('annual')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all ${billingPeriod === 'annual'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            Annual
                            <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">Save 20%</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="pb-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {/* Free Tier */}
                        <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-primary/50 transition-all">
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Free</h3>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-5xl font-bold text-slate-900">$0</span>
                                    <span className="text-slate-600">/month</span>
                                </div>
                                <p className="text-slate-600">Perfect for trying out The Dial</p>
                            </div>

                            <Link
                                href="/auth/signup"
                                className="block w-full py-3 px-6 text-center rounded-lg border-2 border-slate-300 text-slate-700 font-semibold hover:border-slate-400 transition-colors mb-8"
                            >
                                Get Started
                            </Link>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-slate-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-500 line-through">Phone number included</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Native call bridging</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">30 AI minutes/month</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">7-day recording retention</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Basic transcription</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Automatic Sentiment Tagging</span>
                                </div>
                            </div>
                        </div>

                        {/* Pro Tier */}
                        <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-primary/50 transition-all">
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Pro</h3>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-5xl font-bold text-slate-900">${getPrice(29)}</span>
                                    <span className="text-slate-600">/{billingPeriod === 'annual' ? 'mo' : 'month'}</span>
                                </div>
                                {billingPeriod === 'annual' && (
                                    <p className="text-sm text-primary font-semibold mb-2">Billed ${getPrice(29) * 12}/year</p>
                                )}
                                <p className="text-slate-600">For high-performance professionals</p>
                            </div>

                            <Link
                                href="/auth/signup?plan=pro"
                                className="block w-full py-3 px-6 text-center rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-colors mb-8"
                            >
                                Start Free Trial
                            </Link>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">1 phone number included</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Unlimited recording storage</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">200 AI minutes/month</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Ask AI Chat & Insights</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">CRM Intelligence Export</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">WhatsApp call capture</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Priority email support</span>
                                </div>
                            </div>
                        </div>

                        {/* Business Tier */}
                        <div className="bg-white rounded-2xl border-2 border-primary p-8 relative shadow-xl hover:shadow-2xl transition-all">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                                Most Popular
                            </div>

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Business</h3>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-5xl font-bold text-slate-900">${getPrice(49)}</span>
                                    <span className="text-slate-600">/seat/{billingPeriod === 'annual' ? 'mo' : 'month'}</span>
                                </div>
                                {billingPeriod === 'annual' && (
                                    <p className="text-sm text-primary font-semibold mb-2">Billed ${getPrice(49) * 12}/seat/year</p>
                                )}
                                <p className="text-slate-600">For growing teams</p>
                            </div>

                            <Link
                                href="/auth/signup?plan=business"
                                className="block w-full py-3 px-6 text-center rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors mb-8"
                            >
                                Start Free Trial
                            </Link>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Phone number pooling</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Unlimited storage</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Team channels & permissions</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Custom routing profiles</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Team analytics dashboard</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Advanced CRM integrations</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-700">Office treasury library</span>
                                </div>
                            </div>
                        </div>

                        {/* Enterprise Tier */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

                            <div className="mb-6 relative">
                                <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-4xl font-bold">Custom</span>
                                </div>
                                <p className="text-slate-300">For large organizations</p>
                            </div>

                            <Link
                                href="/contact-sales"
                                className="block w-full py-3 px-6 text-center rounded-lg bg-white text-slate-900 font-semibold hover:bg-slate-100 transition-colors mb-8"
                            >
                                Contact Sales
                            </Link>

                            <div className="space-y-4 relative">
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">Everything in Business</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">SSO & SCIM</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">HIPAA compliance</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">Private cloud deployment</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">Custom data retention</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">Dedicated account manager</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-slate-100">24/7 premium support</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Core Features Section */}
            <section className="py-24 bg-white border-y border-slate-200">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Core Platform</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-4">
                            Everything you need to transform your calls
                        </h3>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            All plans include these powerful features to capture, analyze, and act on every conversation.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <Smartphone className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Native Call Bridging</h4>
                                <p className="text-sm text-slate-600">
                                    Add AI to any call using your phone's merge button. No PINs, no complex setup.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <Database className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Crystalline Fidelity</h4>
                                <p className="text-sm text-slate-600">
                                    Network-level capture ensures studio-quality audio for perfect transcription.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <MessageCircle className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">WhatsApp Capture</h4>
                                <p className="text-sm text-slate-600">
                                    First professional bridge for WhatsApp voice calls with crystal-clear quality.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Desktop Browser Calling</h4>
                                <p className="text-sm text-slate-600">
                                    Make calls directly from your dashboard with institutional caller ID.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <Sparkles className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Ask AI Chat</h4>
                                <p className="text-sm text-slate-600">
                                    Query your call history, extract insights, and generate summaries instantly.
                                </p>
                            </div>
                        </div>



                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">AI-Powered Universal Search</h4>
                                <p className="text-sm text-slate-600">
                                    Transform your call history into a searchable business archive. Use Ask AI to instantly tag calls by project or deal.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <ClipboardCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">CRM Export</h4>
                                <p className="text-sm text-slate-600">
                                    Auto-generate summaries ready for Follow Up Boss, HubSpot, or Salesforce.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <Smile className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Automatic Sentiment Tagging</h4>
                                <p className="text-sm text-slate-600">
                                    Instantly see if a call ended positively or negatively. Our AI tags every conversation so you can spot at-risk deals at a glance.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-none h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center text-primary">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">Trusted Identity</h4>
                                <p className="text-sm text-slate-600">
                                    Keep your professional number. No "Spam" labels or number porting required.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Usage-Based Pricing */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">
                            Pay only for what you use
                        </h2>
                        <p className="text-xl text-slate-600">
                            All plans include usage credits. Top up as needed for additional calling.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <Phone className="h-12 w-12 text-primary mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Voice Calls</h3>
                            <div className="text-3xl font-bold text-slate-900 mb-2">$0.02</div>
                            <p className="text-slate-600 mb-4">per minute</p>
                            <p className="text-sm text-slate-500">
                                Crystal-clear voice quality for all your business calls
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <Sparkles className="h-12 w-12 text-primary mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">AI Processing</h3>
                            <div className="text-3xl font-bold text-slate-900 mb-2">$0.20</div>
                            <p className="text-slate-600 mb-4">per minute</p>
                            <p className="text-sm text-slate-500">
                                Real-time AI summaries, action items, and insights
                            </p>
                        </div>

                        <div className="bg-white rounded-xl p-8 border border-slate-200">
                            <Database className="h-12 w-12 text-primary mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Call Recording</h3>
                            <div className="text-3xl font-bold text-slate-900 mb-2">Included</div>
                            <p className="text-slate-600 mb-4">in all plans</p>
                            <p className="text-sm text-slate-500">
                                Studio-quality recordings with unlimited storage on Business+
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 bg-primary/10 border border-primary/20 rounded-xl p-6 text-center">
                        <p className="text-slate-700">
                            <span className="font-semibold">New users get $10 in free credits</span> to try all features
                        </p>
                    </div>
                </div>
            </section >

            {/* Phone Number Rental */}
            < section className="py-16 bg-white border-y border-slate-200" >
                <div className="max-w-5xl mx-auto px-6">
                    <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
                        <div className="flex items-start gap-6">
                            <div className="flex-none h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Phone className="h-7 w-7 text-primary" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-slate-900 mb-3">Phone Number Rental</h3>
                                <p className="text-slate-600 mb-4">
                                    Each phone number costs <span className="font-bold text-slate-900">$2/month</span> to maintain. This covers carrier fees and infrastructure.
                                </p>
                                <div className="grid md:grid-cols-3 gap-4 text-sm">
                                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                                        <div className="font-semibold text-slate-900 mb-1">Free Plan</div>
                                        <div className="text-slate-600">$2/month rental</div>
                                        <div className="text-xs text-slate-500 mt-1">Not included</div>
                                    </div>
                                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                                        <div className="font-semibold text-slate-900 mb-1">Pro Plan</div>
                                        <div className="text-slate-600">1 number included ($0)</div>
                                        <div className="text-xs text-slate-500 mt-1">Additional: $2/number/mo</div>
                                    </div>
                                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                                        <div className="font-semibold text-slate-900 mb-1">Business</div>
                                        <div className="text-slate-600">$2/number/month</div>
                                        <div className="text-xs text-slate-500 mt-1">Pooled across team</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* Industry Solutions */}
            < section className="py-24 bg-white border-y border-slate-200" >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-base font-semibold text-primary uppercase tracking-widest mb-4">Solutions by Industry</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-4">
                            Built for your workflow
                        </h3>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Whether you're a solo professional or a national organization, The Dial adapts to your industry.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Link href="/solutions/real-estate" className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary hover:shadow-lg transition-all">
                            <HomeIcon className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">Real Estate</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                Property search, buyer tracking, and CRM intelligence for agents and brokerages.
                            </p>
                            <span className="text-sm font-semibold text-primary">Learn more →</span>
                        </Link>

                        <Link href="/solutions/legal" className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary hover:shadow-lg transition-all">
                            <Building2 className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">Legal</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                Witness statements, deposition prep, and case summaries for law firms.
                            </p>
                            <span className="text-sm font-semibold text-primary">Learn more →</span>
                        </Link>

                        <Link href="/solutions/healthcare" className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary hover:shadow-lg transition-all">
                            <Shield className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">Healthcare</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                HIPAA-compliant patient consultations and care coordination.
                            </p>
                            <span className="text-sm font-semibold text-primary">Learn more →</span>
                        </Link>

                        <Link href="/solutions/finance" className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary hover:shadow-lg transition-all">
                            <Coins className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">Finance</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                Client advisory tracking, compliance documentation, and wealth management.
                            </p>
                            <span className="text-sm font-semibold text-primary">Learn more →</span>
                        </Link>

                        <Link href="/solutions/insurance" className="group p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary hover:shadow-lg transition-all">
                            <ShieldCheck className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">Insurance</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                Claims processing, policy reviews, and adjuster coordination.
                            </p>
                            <span className="text-sm font-semibold text-primary">Learn more →</span>
                        </Link>

                        <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 flex flex-col justify-center items-center text-center">
                            <Users className="h-10 w-10 text-primary mb-4" />
                            <h4 className="text-xl font-bold text-slate-900 mb-2">Your Industry</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                The Dial adapts to any professional workflow.
                            </p>
                            <Link href="/contact-sales" className="text-sm font-semibold text-primary">
                                Talk to us →
                            </Link>
                        </div>
                    </div>
                </div>
            </section >

            {/* FAQ */}
            < section className="py-24 bg-slate-50" >
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">
                        Frequently asked questions
                    </h2>

                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Can I use my existing phone number?
                            </h3>
                            <p className="text-slate-600">
                                Yes! The Dial works with your existing number. You'll get a dedicated Dial number to bridge AI into any call, while keeping your professional identity intact.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Does it work with WhatsApp calls?
                            </h3>
                            <p className="text-slate-600">
                                Absolutely. The Dial is the first professional platform to support native WhatsApp voice call capture with the same crystal-clear quality as regular phone calls.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Can I change plans at any time?
                            </h3>
                            <p className="text-slate-600">
                                Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the start of your next billing cycle.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                How does the AI chat work?
                            </h3>
                            <p className="text-slate-600">
                                Ask AI lets you query your entire call history in natural language. Ask questions like "What was the buyer's budget?" or "Summarize all calls about the Smith property" and get instant answers.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                What CRM integrations do you support?
                            </h3>
                            <p className="text-slate-600">
                                We integrate with Follow Up Boss, LionDesk, HubSpot, Salesforce, and more. Transcripts and AI summaries can be automatically exported to your CRM.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Is there a free trial?
                            </h3>
                            <p className="text-slate-600">
                                Yes! Pro and Business plans include a 14-day free trial. No credit card required to start. Plus, all new users get $10 in free usage credits.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                Is my data secure and compliant?
                            </h3>
                            <p className="text-slate-600">
                                Yes. We're SOC 2 Type II certified, GDPR compliant, and offer HIPAA compliance for Enterprise customers. All data is encrypted in transit and at rest.
                            </p>
                        </div>
                    </div>
                </div>
            </section >

            {/* CTA */}
            < section className="py-24 px-6 bg-white" >
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Ready to transform your calls?
                    </h2>
                    <p className="text-xl text-slate-600 mb-10">
                        Join thousands of professionals using The Dial to capture, analyze, and act on every conversation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/auth/signup"
                            className="px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors"
                        >
                            Start Free Trial
                        </Link>
                        <Link
                            href="/contact-sales"
                            className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg font-semibold text-lg hover:border-slate-400 transition-colors"
                        >
                            Talk to Sales
                        </Link>
                    </div>
                </div>
            </section >
        </div >
    );
}
