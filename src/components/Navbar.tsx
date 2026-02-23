'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, GitCompareArrows } from 'lucide-react';
import { contactInfo, getWhatsAppLink } from '@/data/contact';
import { useCompare } from '@/components/CompareProvider';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { compareList } = useCompare();
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navBg = scrolled
        ? 'bg-[#172554] shadow-lg py-2'
        : isHome
            ? 'bg-transparent py-4'
            : 'bg-[#1e3a8a] py-4';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm group-hover:bg-white/20 transition-all">
                        <span className="text-2xl font-serif font-bold text-accent">RK</span>
                    </div>
                    <div className="flex flex-col">
                        <span className={`text-xl font-bold font-serif leading-none ${scrolled ? 'text-white' : 'text-white drop-shadow-md'}`}>RK Tours</span>
                        <span className="text-[10px] tracking-widest uppercase text-accent font-medium">N Travels</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/" className="text-white hover:text-accent transition-colors font-medium">Home</Link>
                    <Link href="/packages" className="text-white hover:text-accent transition-colors font-medium">Packages</Link>
                    <Link href="/blog" className="text-white hover:text-accent transition-colors font-medium">Blog</Link>
                    <Link href="/contact" className="text-white hover:text-accent transition-colors font-medium">Contact</Link>

                    {/* Compare Badge */}
                    <Link href="/compare" className="relative text-white hover:text-accent transition-colors">
                        <GitCompareArrows size={20} />
                        {compareList.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-saffron text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {compareList.length}
                            </span>
                        )}
                    </Link>

                    <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 text-white/90 hover:text-white transition-colors text-sm">
                        <Phone size={16} className="text-accent" />
                        {contactInfo.phone}
                    </a>

                    <Link
                        href="/quote"
                        className="btn-action bg-accent hover:bg-accent-dark text-primary-dark font-bold px-6 py-2 rounded-full !text-xs !py-3"
                    >
                        PLAN MY TRIP
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-primary-dark border-t border-white/10 shadow-xl md:hidden flex flex-col p-6 gap-5">
                    <Link href="/" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Home</Link>
                    <Link href="/packages" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Packages</Link>
                    <Link href="/blog" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Blog</Link>
                    <Link href="/contact" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Contact</Link>
                    <Link href="/compare" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium flex items-center gap-2">
                        Compare {compareList.length > 0 && <span className="bg-saffron text-white text-xs px-2 py-0.5 rounded-full">{compareList.length}</span>}
                    </Link>
                    <div className="h-px bg-white/10 my-1" />
                    <a href={`tel:${contactInfo.phone}`} className="text-accent font-bold text-lg">{contactInfo.phone}</a>
                </div>
            )}
        </nav>
    );
}
