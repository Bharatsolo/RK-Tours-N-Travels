import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight, Instagram, Facebook, Globe } from 'lucide-react';
import { contactInfo, getWhatsAppLink } from '@/data/contact';

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen bg-cream pb-20">
            <div className="container-custom">

                {/* Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto pt-8">
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#172554] mb-6">Get In Touch</h1>
                    <p className="text-lg text-slate-600">
                        Have questions about a destination? Need a custom itinerary?
                        We&apos;re just a message away — reach out anytime!
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {/* Phone */}
                    <a href={`tel:${contactInfo.phone}`} className="group bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all">
                        <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1e3a8a] transition-colors">
                            <Phone className="text-[#1e3a8a] w-6 h-6 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Call Us</h3>
                        <p className="text-sm text-slate-500 mb-3">Mon-Sat, 10am - 8pm</p>
                        <p className="text-[#1e3a8a] font-bold">{contactInfo.phone}</p>
                    </a>

                    {/* WhatsApp */}
                    <a href={getWhatsAppLink("Hi RK Tours N Travels! I have a query.")} target="_blank" rel="noopener noreferrer" className="group bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all">
                        <div className="bg-green-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#25D366] transition-colors relative">
                            <MessageCircle className="text-[#25D366] w-6 h-6 group-hover:text-white transition-colors" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">WhatsApp</h3>
                        <p className="text-sm text-slate-500 mb-3">Fastest response</p>
                        <p className="text-[#25D366] font-bold">Chat Now →</p>
                    </a>

                    {/* Email */}
                    <a href={`mailto:${contactInfo.email}`} className="group bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all">
                        <div className="bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#f59e0b] transition-colors">
                            <Mail className="text-[#f59e0b] w-6 h-6 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Email</h3>
                        <p className="text-sm text-slate-500 mb-3">For detailed queries</p>
                        <p className="text-[#f59e0b] font-bold break-all">{contactInfo.email}</p>
                    </a>


                </div>

                {/* Get a Quote CTA */}
                <div className="bg-gradient-to-r from-[#1e3a8a] to-[#172554] rounded-2xl p-8 md:p-12 mb-16">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold font-serif text-white mb-2">Want a Free Quote?</h2>
                            <p className="text-white/70">Fill our quick form and get a customized itinerary with the best prices — within 1 hour!</p>
                        </div>
                        <Link
                            href="/quote"
                            className="shrink-0 bg-[#f59e0b] hover:bg-[#d97706] text-white font-bold py-4 px-8 rounded-xl transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl text-lg"
                        >
                            Get Free Quote <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

                {/* Address + Map + Office Hours */}
                <div className="grid lg:grid-cols-5 gap-8 mb-16">
                    {/* Left - Address & Hours */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                            <h2 className="text-xl font-bold font-serif text-[#172554] mb-6">Our Office</h2>
                            <div className="flex gap-4 items-start mb-6">
                                <MapPin className="text-[#f59e0b] w-5 h-5 shrink-0 mt-1" />
                                <p className="text-slate-700 leading-relaxed">{contactInfo.address}</p>
                            </div>
                            <div className="flex gap-4 items-start">
                                <Clock className="text-[#f59e0b] w-5 h-5 shrink-0 mt-0.5" />
                                <div className="text-sm space-y-1">
                                    <p className="text-slate-700 font-medium">Monday - Saturday</p>
                                    <p className="text-slate-500">10:00 AM — 8:00 PM</p>
                                    <p className="text-slate-700 font-medium mt-2">Sunday</p>
                                    <p className="text-slate-500">By appointment only</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
                            <h2 className="text-xl font-bold font-serif text-[#172554] mb-6">Follow Us</h2>
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform">
                                    <Instagram size={22} />
                                </a>
                                <a href="#" className="w-12 h-12 bg-[#1877F2] rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform">
                                    <Facebook size={22} />
                                </a>
                                <a href="#" className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform">
                                    <Globe size={22} />
                                </a>
                                <a href={getWhatsAppLink("Hi!")} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform">
                                    <MessageCircle size={22} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right - Google Map */}
                    <div className="lg:col-span-3 bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15307.747193630678!2d79.8828833!3d16.4283872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a352528148b6711%3A0x6b677a27f6a70e87!2sPiduguralla%2C%20Andhra%20Pradesh%20522413!5e0!3m2!1sen!2sin!4v1714243681552!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '400px' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="RK Tours N Travels Office Location"
                        />
                    </div>
                </div>

                {/* FAQ-style quick answers */}
                <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 border border-gray-100">
                    <h2 className="text-2xl font-bold font-serif text-[#172554] mb-8 text-center">Common Questions</h2>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="border-l-4 border-[#f59e0b] pl-4">
                            <h4 className="font-bold text-slate-800 mb-1">How fast do you respond?</h4>
                            <p className="text-sm text-slate-500">We reply within 1 hour on WhatsApp and within 24 hours on email.</p>
                        </div>
                        <div className="border-l-4 border-[#1e3a8a] pl-4">
                            <h4 className="font-bold text-slate-800 mb-1">Can I customize a package?</h4>
                            <p className="text-sm text-slate-500">Absolutely! Every trip can be tailored to your dates, budget, and preferences.</p>
                        </div>
                        <div className="border-l-4 border-[#25D366] pl-4">
                            <h4 className="font-bold text-slate-800 mb-1">Do you handle visa processing?</h4>
                            <p className="text-sm text-slate-500">Yes, for all international packages we provide complete visa assistance.</p>
                        </div>
                        <div className="border-l-4 border-purple-500 pl-4">
                            <h4 className="font-bold text-slate-800 mb-1">Is there a cancellation policy?</h4>
                            <p className="text-sm text-slate-500">Yes, free cancellation up to 15 days before travel. Terms vary by package.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
