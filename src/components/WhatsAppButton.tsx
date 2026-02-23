'use client';

import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '@/data/contact';
import { useEffect, useState } from 'react';

export default function WhatsAppButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <a
            href={getWhatsAppLink("Hi RK Tours N Travels, I want to plan a trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
        >
            <div className="relative">
                <MessageCircle size={24} fill="white" className="text-white" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
            </div>
            <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-bold text-green-100 uppercase tracking-wide">Chat with us</span>
                <span className="text-sm font-bold">WhatsApp</span>
            </div>
        </a>
    );
}
