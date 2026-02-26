import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom max-w-4xl">

                {/* Header */}
                <div className="text-center mb-12 pt-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1e3a8a]/10 mb-4">
                        <FileText size={32} className="text-[#1e3a8a]" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#172554] mb-4">Terms of Service</h1>
                    <p className="text-slate-500">Last updated: February 20, 2026</p>
                </div>

                <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 border border-gray-100 prose prose-slate max-w-none">

                    <h2 className="text-xl font-bold text-[#172554] font-serif">1. Acceptance of Terms</h2>
                    <p className="text-slate-600 leading-relaxed">
                        By accessing and using the RK Tours N Travels website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">2. Services</h2>
                    <p className="text-slate-600 leading-relaxed">
                        RK Tours N Travels provides travel planning, booking, and tour management services including domestic and international tour packages, hotel bookings, visa assistance, travel insurance coordination, and customized itineraries.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">3. Booking & Payment</h2>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li>All bookings are subject to availability at the time of confirmation.</li>
                        <li>A <strong>minimum advance payment of 30%</strong> of the total package cost is required to confirm any booking.</li>
                        <li>The remaining balance must be paid <strong>at least 15 days before</strong> the date of departure.</li>
                        <li>Payments can be made via bank transfer (NEFT/IMPS/UPI), credit/debit card, or cash at our office.</li>
                        <li>Prices are quoted in Indian Rupees (₹) and are subject to change based on availability, currency fluctuations (for international packages), and seasonal pricing.</li>
                        <li>GST and other applicable taxes are included in the quoted price unless stated otherwise.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">4. Cancellation & Refunds</h2>
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-slate-600">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-amber-200">
                                    <th className="py-2 font-bold text-slate-800">Cancellation Period</th>
                                    <th className="py-2 font-bold text-slate-800">Refund</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-amber-100">
                                    <td className="py-2">30+ days before departure</td>
                                    <td className="py-2 text-green-700 font-medium">90% refund</td>
                                </tr>
                                <tr className="border-b border-amber-100">
                                    <td className="py-2">15–29 days before departure</td>
                                    <td className="py-2 text-yellow-700 font-medium">50% refund</td>
                                </tr>
                                <tr className="border-b border-amber-100">
                                    <td className="py-2">7–14 days before departure</td>
                                    <td className="py-2 text-orange-700 font-medium">25% refund</td>
                                </tr>
                                <tr>
                                    <td className="py-2">Less than 7 days</td>
                                    <td className="py-2 text-red-700 font-medium">No refund</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-4">
                        <li>Cancellation requests must be made in writing via email or WhatsApp.</li>
                        <li>Refunds will be processed within <strong>7–10 working days</strong> from cancellation approval.</li>
                        <li>Non-refundable components (visa fees, insurance, airline penalties) will be deducted from the refund.</li>
                        <li>In case of cancellation by RK Tours N Travels due to unforeseen circumstances, a <strong>full refund</strong> or rescheduling option will be provided.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">5. Travel Documents & Visa</h2>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li>It is the traveller&apos;s responsibility to ensure valid passports, visas, and travel documents.</li>
                        <li>RK Tours N Travels provides <strong>visa assistance</strong> but does not guarantee visa approval, as it is at the discretion of the respective embassy/consulate.</li>
                        <li>In case of visa rejection, cancellation charges as per our policy will apply. Visa fees are non-refundable.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">6. Itinerary Changes</h2>
                    <p className="text-slate-600 leading-relaxed">
                        RK Tours N Travels reserves the right to modify itineraries due to weather conditions, political unrest, natural disasters, flight cancellations, or other circumstances beyond our control. In such cases, suitable alternatives will be arranged at no additional cost wherever possible.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">7. Travel Insurance</h2>
                    <p className="text-slate-600 leading-relaxed">
                        We strongly recommend purchasing comprehensive travel insurance for all trips. RK Tours N Travels can assist in arranging travel insurance through our partner providers. We are not liable for any losses or expenses arising from medical emergencies, trip cancellations, or baggage loss that are not covered under insurance.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">8. Traveller Responsibilities</h2>
                    <ul className="list-disc pl-6 text-slate-600 space-y-2">
                        <li>Travellers must follow all local laws, customs, and regulations of the destination country/state.</li>
                        <li>RK Tours N Travels is not responsible for any loss, injury, or damage arising from the traveller&apos;s own negligence.</li>
                        <li>Travellers must inform us of any medical conditions, dietary restrictions, or special needs at the time of booking.</li>
                        <li>It is the traveller&apos;s responsibility to arrive at pick-up points and airports on time.</li>
                    </ul>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">9. Liability Limitation</h2>
                    <p className="text-slate-600 leading-relaxed">
                        RK Tours N Travels acts as an intermediary between travellers and various service providers (hotels, airlines, transport, etc.). We are not liable for any delays, cancellations, overbookings, or service deficiencies caused by third-party providers. Our liability is limited to the total amount paid by the customer for the specific service.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">10. Intellectual Property</h2>
                    <p className="text-slate-600 leading-relaxed">
                        All content on this website — including text, images, logos, and design — is the property of RK Tours N Travels and is protected by intellectual property laws. You may not reproduce, distribute, or use any content without our written permission.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">11. Dispute Resolution</h2>
                    <p className="text-slate-600 leading-relaxed">
                        Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts in Noida, Uttar Pradesh, India. We encourage customers to first reach out to us directly so we can resolve any concerns amicably.
                    </p>

                    <h2 className="text-xl font-bold text-[#172554] font-serif mt-8">12. Contact Us</h2>
                    <p className="text-slate-600 leading-relaxed">
                        For any questions about these terms, please reach out:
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
