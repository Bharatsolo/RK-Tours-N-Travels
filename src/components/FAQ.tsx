'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '@/data/faq';

export default function FAQ({ items }: { items: FAQItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="space-y-4">
            {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                    <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <button
                            onClick={() => setOpenIndex(isOpen ? null : idx)}
                            className="w-full flex items-center justify-between p-5 text-left hover:bg-cream/50 transition-colors"
                        >
                            <span className="font-bold text-primary-dark text-sm md:text-base pr-4">{item.question}</span>
                            <ChevronDown
                                size={20}
                                className={`shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            />
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{item.answer}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
