'use client';

import { useState } from 'react';
import { X, Search, Sparkles, Map, Wallet, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface TripQuizProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function TripQuiz({ isOpen, onClose }: TripQuizProps) {
    const [step, setStep] = useState(1);
    const [preferences, setPreferences] = useState({
        vibe: '',
        companion: '',
        budget: ''
    });

    const handleSelect = (category: string, value: string) => {
        setPreferences(prev => ({ ...prev, [category]: value }));
        setTimeout(() => setStep(prev => prev + 1), 300); // Auto-advance after selection
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-10"
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className="bg-gradient-to-r from-[#172554] to-[#1e3a8a] p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
                    <Sparkles className="text-accent absolute top-6 left-6 opacity-30" size={32} />
                    <Sparkles className="text-accent absolute bottom-6 right-6 opacity-30 animate-pulse" size={24} />

                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 relative z-10">Find Your Perfect Trip</h2>
                    <p className="text-blue-100 text-sm md:text-base relative z-10">Answer 3 quick questions to get a personalized recommendation!</p>

                    {/* Progress Bar */}
                    <div className="flex justify-center gap-2 mt-6">
                        {[1, 2, 3, 4].map((s) => (
                            <div
                                key={s}
                                className={`h-1.5 rounded-full transition-all duration-300 ${s === step ? 'w-8 bg-accent' : s < step ? 'w-4 bg-green-400' : 'w-4 bg-white/20'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    {step === 1 && (
                        <div className="space-y-4 animate-in slide-in-from-right-4">
                            <h3 className="text-xl font-bold text-slate-800 text-center mb-6 flex items-center justify-center gap-2">
                                <Map className="text-[#1e3a8a]" size={20} /> What's your travel vibe?
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { id: 'relaxing', title: 'Relaxing Beach', icon: '🏖️' },
                                    { id: 'adventure', title: 'Adventure & Mountains', icon: '⛰️' },
                                    { id: 'culture', title: 'Culture & Heritage', icon: '🕌' },
                                    { id: 'city', title: 'City & Shopping', icon: '🏙️' }
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleSelect('vibe', option.id)}
                                        className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 hover:border-accent hover:bg-amber-50 ${preferences.vibe === option.id ? 'border-accent bg-amber-50' : 'border-gray-100'}`}
                                    >
                                        <span className="text-3xl">{option.icon}</span>
                                        <span className="text-sm font-semibold text-slate-700">{option.title}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4 animate-in slide-in-from-right-4">
                            <h3 className="text-xl font-bold text-slate-800 text-center mb-6 flex items-center justify-center gap-2">
                                <Search className="text-[#1e3a8a]" size={20} /> Who are you traveling with?
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { id: 'couple', title: 'Couple / Honeymoon', icon: '❤️' },
                                    { id: 'family', title: 'Family with Kids', icon: '👨‍👩‍👧‍👦' },
                                    { id: 'friends', title: 'Group of Friends', icon: '🎉' },
                                    { id: 'solo', title: 'Solo Traveler', icon: '🎒' }
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleSelect('companion', option.id)}
                                        className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 hover:border-accent hover:bg-amber-50 ${preferences.companion === option.id ? 'border-accent bg-amber-50' : 'border-gray-100'}`}
                                    >
                                        <span className="text-2xl">{option.icon}</span>
                                        <span className="font-semibold text-slate-700">{option.title}</span>
                                    </button>
                                ))}
                            </div>
                            <button onClick={() => setStep(1)} className="text-sm text-slate-500 hover:text-slate-800 mt-4 block mx-auto">← Back</button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4 animate-in slide-in-from-right-4">
                            <h3 className="text-xl font-bold text-slate-800 text-center mb-6 flex items-center justify-center gap-2">
                                <Wallet className="text-[#1e3a8a]" size={20} /> What's your budget style?
                            </h3>
                            <div className="space-y-3">
                                {[
                                    { id: 'budget', title: 'Budget / Standard', subtitle: 'Good hotels, cost-effective transport' },
                                    { id: 'premium', title: 'Premium / Comfort', subtitle: '4-star stays, private transfers' },
                                    { id: 'luxury', title: 'Luxury / 5-Star', subtitle: 'The finest experiences without limits' }
                                ].map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleSelect('budget', option.id)}
                                        className={`w-full p-4 rounded-xl border-2 text-left transition-all hover:border-accent hover:bg-amber-50 ${preferences.budget === option.id ? 'border-accent bg-amber-50' : 'border-gray-100'}`}
                                    >
                                        <div className="font-semibold text-slate-700">{option.title}</div>
                                        <div className="text-xs text-slate-500 mt-1">{option.subtitle}</div>
                                    </button>
                                ))}
                            </div>
                            <button onClick={() => setStep(2)} className="text-sm text-slate-500 hover:text-slate-800 mt-4 block mx-auto">← Back</button>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="text-center animate-in zoom-in-95 duration-500">
                            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                                <CheckCircle2 size={40} className="text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold font-serif text-[#172554] mb-2">We found your match!</h3>
                            <p className="text-slate-600 mb-6">
                                Based on your vibe ({preferences.vibe}) for a {preferences.companion} trip on a {preferences.budget} budget,
                                our travel experts have the perfect customized itinerary ready for you.
                            </p>

                            <Link
                                href="/contact"
                                onClick={onClose}
                                className="inline-block w-full bg-[#1e3a8a] hover:bg-[#172554] text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-blue-900/20"
                            >
                                Get Your Custom Quote Now
                            </Link>
                            <p className="text-xs text-slate-400 mt-4">Takes less than 1 minute across WhatsApp!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
