'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { packages } from '@/data/packages';
import { getWhatsAppLink } from '@/data/contact';

export default function EnquiryForm() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        packageInterest: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `Hi RK Tours N Travels! 👋
        
*New Enquiry*
━━━━━━━━━━━━
👤 Name: ${form.name}
📱 Phone: ${form.phone}
📧 Email: ${form.email || 'Not provided'}
🏖️ Package: ${form.packageInterest || 'Not selected'}
💬 Message: ${form.message || 'I want more details'}`;

        window.open(getWhatsAppLink(text), '_blank');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                    <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                    <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 99999 99999"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-sm"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email (Optional)</label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Package Interest</label>
                    <select
                        value={form.packageInterest}
                        onChange={e => setForm({ ...form, packageInterest: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-sm bg-white"
                    >
                        <option value="">Select a package</option>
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
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Message</label>
                <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your travel plans, preferred dates, number of travellers..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all text-sm resize-none"
                />
            </div>

            <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
                <Send size={18} />
                Send Enquiry via WhatsApp
            </button>
            <p className="text-xs text-slate-400 text-center">Your enquiry will be sent via WhatsApp for fastest response</p>
        </form>
    );
}
