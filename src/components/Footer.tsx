import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { contactInfo } from '@/data/contact';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white/80 pt-16 pb-8 border-t-4 border-accent">
            <div className="container-custom grid md:grid-cols-3 gap-12 mb-12">

                {/* Brand */}
                <div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-4">RK Tours <span className="text-accent">N Travels</span></h3>
                    <p className="text-sm leading-relaxed mb-6 max-w-xs">
                        Premium travel experiences curated for the Indian traveler.
                        From the backwaters of Kerala to the skylines of Dubai, we make your journey unforgettable.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary-dark transition-all"><Instagram size={20} /></a>
                        <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary-dark transition-all"><Facebook size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-bold text-white mb-6 font-serif">Explore</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                        <li><Link href="/packages" className="hover:text-accent transition-colors">All Packages</Link></li>
                        <li><Link href="/packages?category=domestic" className="hover:text-accent transition-colors">Domestic Tours</Link></li>
                        <li><Link href="/packages?category=international" className="hover:text-accent transition-colors">International Tours</Link></li>
                        <li><Link href="/blog" className="hover:text-accent transition-colors">Travel Blog</Link></li>
                        <li><Link href="/compare" className="hover:text-accent transition-colors">Compare Packages</Link></li>
                        <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-lg font-bold text-white mb-6 font-serif">Visit Us</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex gap-3 items-start">
                            <MapPin size={20} className="text-accent shrink-0 mt-1" />
                            <span>{contactInfo.address}</span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Phone size={20} className="text-accent shrink-0" />
                            <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors">{contactInfo.phone}</a>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Mail size={20} className="text-accent shrink-0" />
                            <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">{contactInfo.email}</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container-custom pt-8 border-t border-white/10 text-center text-xs text-white/40 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} RK Tours N Travels. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-white">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
