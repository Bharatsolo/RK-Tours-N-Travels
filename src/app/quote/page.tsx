import QuoteForm from '@/components/QuoteForm';
import { ShieldCheck, Clock, IndianRupee, HeartHandshake } from 'lucide-react';

export default function QuotePage() {
    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom section-padding">
                <div className="grid lg:grid-cols-5 gap-12 items-start">
                    {/* Left Side — Form */}
                    <div className="lg:col-span-3">
                        <QuoteForm />
                    </div>

                    {/* Right Side — Why Choose Us */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                            <h3 className="text-xl font-bold font-serif text-[#172554] mb-6">Why Get a Quote from Us?</h3>
                            <div className="space-y-5">
                                <div className="flex gap-4">
                                    <div className="bg-[#f59e0b]/10 p-3 rounded-xl shrink-0 h-fit">
                                        <IndianRupee size={22} className="text-[#f59e0b]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Best Price Guarantee</h4>
                                        <p className="text-xs text-slate-500 mt-1">We match or beat any competitor&apos;s price for the same itinerary</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-[#f59e0b]/10 p-3 rounded-xl shrink-0 h-fit">
                                        <Clock size={22} className="text-[#f59e0b]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">Reply Within 1 Hour</h4>
                                        <p className="text-xs text-slate-500 mt-1">Our travel experts respond lightning fast with detailed quotes</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-[#f59e0b]/10 p-3 rounded-xl shrink-0 h-fit">
                                        <HeartHandshake size={22} className="text-[#f59e0b]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">100% Customizable</h4>
                                        <p className="text-xs text-slate-500 mt-1">Every trip is tailored to your preferences, budget, and travel style</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-[#f59e0b]/10 p-3 rounded-xl shrink-0 h-fit">
                                        <ShieldCheck size={22} className="text-[#f59e0b]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm">No Hidden Charges</h4>
                                        <p className="text-xs text-slate-500 mt-1">Transparent pricing — what you see is what you pay</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial Card */}
                        <div className="bg-gradient-to-br from-[#1e3a8a] to-[#172554] rounded-2xl p-8 text-white">
                            <div className="text-3xl mb-3">&ldquo;</div>
                            <p className="text-sm leading-relaxed text-white/90">
                                RK Tours N Travels gave us an amazing quote for our Bali honeymoon — ₹15,000 cheaper than what we found online. The trip was perfect!
                            </p>
                            <div className="mt-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">RP</div>
                                <div>
                                    <p className="font-bold text-sm">Rahul & Priya</p>
                                    <p className="text-white/60 text-xs">Bali Honeymoon, 2025</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
                                <p className="text-2xl font-bold text-[#1e3a8a]">500+</p>
                                <p className="text-[10px] text-slate-500 mt-1">Happy Travellers</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
                                <p className="text-2xl font-bold text-[#1e3a8a]">20+</p>
                                <p className="text-[10px] text-slate-500 mt-1">Destinations</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
                                <p className="text-2xl font-bold text-[#1e3a8a]">4.9⭐</p>
                                <p className="text-[10px] text-slate-500 mt-1">Rating</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
