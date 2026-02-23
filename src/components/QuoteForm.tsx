'use client';

import { useState } from 'react';
import { Send, Users, Calendar, MapPin, Wallet, User, Phone, Mail, MessageSquare, CheckCircle2, PartyPopper } from 'lucide-react';
import { packages } from '@/data/packages';

export default function QuoteForm() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        destination: '',
        travelDate: '',
        returnDate: '',
        adults: '2',
        children: '0',
        budget: '',
        accommodation: '',
        message: ''
    });

    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('/api/quote', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });

            if (res.ok) {
                setStatus('success');
                setForm({
                    name: '', phone: '', email: '', destination: '',
                    travelDate: '', returnDate: '', adults: '2',
                    children: '0', budget: '', accommodation: '', message: ''
                });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

    // Success State
    if (status === 'success') {
        return (
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="px-8 py-16 text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                        <CheckCircle2 size={40} className="text-green-600" />
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <PartyPopper size={24} className="text-[#f59e0b]" />
                        <h2 className="text-2xl font-bold font-serif text-[#172554]">Quote Request Sent!</h2>
                        <PartyPopper size={24} className="text-[#f59e0b]" />
                    </div>
                    <p className="text-slate-600 max-w-md mx-auto mb-2">
                        Thank you for your interest! Our travel expert will contact you on
                        <span className="font-bold text-[#1e3a8a]"> WhatsApp</span> within
                        <span className="font-bold text-green-600"> 1 hour</span> with the best quote.
                    </p>
                    <p className="text-sm text-slate-400 mb-8">
                        Check your WhatsApp for a confirmation message from RK Tours N Travels.
                    </p>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 max-w-sm mx-auto mb-6">
                        <p className="text-sm text-green-700">
                            💬 We&apos;ll reach out to you shortly with a personalized itinerary and the best prices!
                        </p>
                    </div>

                    <button
                        onClick={() => setStatus('idle')}
                        className="text-[#1e3a8a] font-semibold hover:underline text-sm"
                    >
                        ← Submit another quote request
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1e3a8a] to-[#172554] px-8 py-6">
                <h2 className="text-2xl font-bold font-serif text-white">Get a Free Quote</h2>
                <p className="text-white/70 text-sm mt-1">Fill in your details and we&apos;ll send you the best deal within 1 hour!</p>
            </div>

            {status === 'error' && (
                <div className="mx-8 mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-sm text-red-700">⚠️ Something went wrong. Please try again or contact us directly on WhatsApp.</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                {/* Row 1: Name & Phone */}
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <User size={14} className="text-[#1e3a8a]" /> Full Name *
                        </label>
                        <input
                            type="text"
                            required
                            value={form.name}
                            onChange={e => update('name', e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        />
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Phone size={14} className="text-[#1e3a8a]" /> Phone Number *
                        </label>
                        <input
                            type="tel"
                            required
                            value={form.phone}
                            onChange={e => update('phone', e.target.value)}
                            placeholder="+91 99999 99999"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        />
                    </div>
                </div>

                {/* Row 2: Email & Destination */}
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Mail size={14} className="text-[#1e3a8a]" /> Email (Optional)
                        </label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={e => update('email', e.target.value)}
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        />
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <MapPin size={14} className="text-[#1e3a8a]" /> Destination
                        </label>
                        <select
                            value={form.destination}
                            onChange={e => update('destination', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        >
                            <option value="">Select destination</option>
                            <optgroup label="International">
                                {packages.filter(p => p.category === 'international').map(p => (
                                    <option key={p.slug} value={p.name}>{p.name}</option>
                                ))}
                            </optgroup>
                            <optgroup label="Domestic">
                                {packages.filter(p => p.category === 'domestic').map(p => (
                                    <option key={p.slug} value={p.name}>{p.name}</option>
                                ))}
                            </optgroup>
                            <option value="Custom">Custom / Not Sure</option>
                        </select>
                    </div>
                </div>

                {/* Row 3: Travel Dates */}
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Calendar size={14} className="text-[#1e3a8a]" /> Travel Date
                        </label>
                        <input
                            type="date"
                            value={form.travelDate}
                            onChange={e => update('travelDate', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        />
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Calendar size={14} className="text-[#1e3a8a]" /> Return Date
                        </label>
                        <input
                            type="date"
                            value={form.returnDate}
                            onChange={e => update('returnDate', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        />
                    </div>
                </div>

                {/* Row 4: Travellers & Budget */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Users size={14} className="text-[#1e3a8a]" /> Adults *
                        </label>
                        <select
                            required
                            value={form.adults}
                            onChange={e => update('adults', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                            <option value="10+">10+</option>
                        </select>
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Users size={14} className="text-[#1e3a8a]" /> Children
                        </label>
                        <select
                            value={form.children}
                            onChange={e => update('children', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        >
                            {[0, 1, 2, 3, 4, 5].map(n => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Wallet size={14} className="text-[#1e3a8a]" /> Budget
                        </label>
                        <select
                            value={form.budget}
                            onChange={e => update('budget', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        >
                            <option value="">Select</option>
                            <option value="Under ₹25,000">Under ₹25,000</option>
                            <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                            <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                            <option value="₹1,00,000 - ₹2,00,000">₹1 - 2 Lakh</option>
                            <option value="Above ₹2,00,000">Above ₹2 Lakh</option>
                        </select>
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            🏨 Stay
                        </label>
                        <select
                            value={form.accommodation}
                            onChange={e => update('accommodation', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm bg-gray-50/50"
                        >
                            <option value="">Select</option>
                            <option value="Budget (2-3 Star)">Budget (2-3 Star)</option>
                            <option value="Standard (3-4 Star)">Standard (3-4 Star)</option>
                            <option value="Premium (4-5 Star)">Premium (4-5 Star)</option>
                            <option value="Luxury (5 Star+)">Luxury (5 Star+)</option>
                        </select>
                    </div>
                </div>

                {/* Message */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                        <MessageSquare size={14} className="text-[#1e3a8a]" /> Special Requests
                    </label>
                    <textarea
                        value={form.message}
                        onChange={e => update('message', e.target.value)}
                        placeholder="Any special requirements? E.g., vegetarian meals, wheelchair access, honeymoon setup..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#f59e0b] focus:border-[#f59e0b] outline-none transition-all text-sm resize-none bg-gray-50/50"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-gradient-to-r from-[#f59e0b] to-[#d97706] hover:from-[#d97706] hover:to-[#b45309] disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl text-lg disabled:cursor-not-allowed"
                >
                    {status === 'sending' ? (
                        <>
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Get My Free Quote
                        </>
                    )}
                </button>
                <p className="text-xs text-slate-400 text-center">We&apos;ll contact you on WhatsApp within 1 hour with the best quote!</p>
            </form>
        </div>
    );
}
