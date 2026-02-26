import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom max-w-4xl">

                {/* Header */}
                <div className="text-center mb-12 pt-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1e3a8a]/10 mb-4">
                        <ShieldCheck size={32} className="text-[#1e3a8a]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#172554] mb-4">Privacy Policy</h1>
                    <p className="text-slate-500">Last updated: February 20, 2026</p>
                </div>

                <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 border border-gray-100 prose prose-slate max-w-none">

                    <h2 className="text-xl font-bold text-[#172554] font-serif">1. Introduction</h2>
                    <p className="text-slate-600 leading-relaxed">
                        RK Tours N Travels (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, store, and protect your information when you visit our website or use our services.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">2. Information We Collect</h2>
                    <p className="text-slate-600 leading-relaxed mb-3">We may collect the following types of personal information:</p>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li><strong>Personal Details:</strong> Name, phone number, email address</li>
                        <li><strong>Travel Preferences:</strong> Destination interest, travel dates, number of travellers, budget range, accommodation preferences</li>
                        <li><strong>Communication Data:</strong> Messages you send via our quote form, WhatsApp, email, or phone</li>
                        <li><strong>Technical Data:</strong> IP address, browser type, device information, pages visited (collected automatically)</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">3. How We Use Your Information</h2>
                    <p className="text-slate-600 leading-relaxed mb-3">We use your personal data for the following purposes:</p>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li>To respond to your enquiries and provide travel quotes</li>
                        <li>To plan, book, and manage your travel arrangements</li>
                        <li>To communicate with you about your bookings, including confirmations and updates</li>
                        <li>To send promotional offers and travel deals (only with your consent)</li>
                        <li>To improve our website and services</li>
                        <li>To comply with legal obligations</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">4. Data Sharing</h2>
                    <p className="text-slate-600 leading-relaxed mb-3">We may share your data with:</p>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li><strong>Travel Partners:</strong> Hotels, airlines, transport providers, and local tour operators — only the information necessary to fulfil your booking</li>
                        <li><strong>Visa Processing Agencies:</strong> For international travel packages requiring visa assistance</li>
                        <li><strong>Payment Processors:</strong> For secure payment handling</li>
                    </ul>
                    <p className="text-slate-600 leading-relaxed mt-3">
                        We <strong>never sell</strong> your personal data to third parties for marketing purposes.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">5. Data Security</h2>
                    <p className="text-slate-600 leading-relaxed">
                        We implement appropriate security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">6. Data Retention</h2>
                    <p className="text-slate-600 leading-relaxed">
                        We retain your personal data for as long as necessary to fulfil the purposes for which it was collected, typically for 3 years after your last interaction with us. Booking records may be retained longer for legal and accounting purposes.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">7. Your Rights</h2>
                    <p className="text-slate-600 leading-relaxed mb-3">You have the right to:</p>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                        <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                        <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                        <li><strong>Opt-out:</strong> Unsubscribe from promotional communications at any time</li>
                    </ul>
                    <p className="text-slate-600 leading-relaxed mt-3">
                        To exercise any of these rights, please contact us at <a href="mailto:rktoursntravels94@gmail.com" className="text-[#1e3a8a] font-bold hover:underline">rktoursntravels94@gmail.com</a>.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">8. Cookies</h2>
                    <p className="text-slate-600 leading-relaxed">
                        Our website may use cookies and similar technologies to enhance your browsing experience. You can control cookie settings through your browser preferences.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">9. Changes to This Policy</h2>
                    <p className="text-slate-600 leading-relaxed">
                        We may update this privacy policy from time to time. Any changes will be posted on this page with a revised &quot;Last updated&quot; date.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">10. Contact Us</h2>
                    <p className="text-slate-600 leading-relaxed">
                        If you have questions about this privacy policy or how we handle your data, please contact us:
                    </p>
                    <div className="bg-gray-50 rounded-xl p-6 mt-3">
                        <p className="text-slate-700 font-medium">RK Tours N Travels</p>
                        <p className="text-slate-600 text-sm">📧 rktoursntravels94@gmail.com</p>
                        <p className="text-slate-600 text-sm">📱 +91 8331051132</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
