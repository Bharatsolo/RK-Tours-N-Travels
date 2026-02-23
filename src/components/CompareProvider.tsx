'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface CompareContextType {
    compareList: string[];
    addToCompare: (slug: string) => void;
    removeFromCompare: (slug: string) => void;
    isInCompare: (slug: string) => boolean;
    clearCompare: () => void;
}

const CompareContext = createContext<CompareContextType>({
    compareList: [],
    addToCompare: () => { },
    removeFromCompare: () => { },
    isInCompare: () => false,
    clearCompare: () => { },
});

export function CompareProvider({ children }: { children: ReactNode }) {
    const [compareList, setCompareList] = useState<string[]>([]);

    const addToCompare = (slug: string) => {
        if (compareList.length >= 3) {
            alert('You can compare up to 3 packages at a time. Remove one first.');
            return;
        }
        if (!compareList.includes(slug)) {
            setCompareList([...compareList, slug]);
        }
    };

    const removeFromCompare = (slug: string) => {
        setCompareList(compareList.filter(s => s !== slug));
    };

    const isInCompare = (slug: string) => compareList.includes(slug);

    const clearCompare = () => setCompareList([]);

    return (
        <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, isInCompare, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
}

export const useCompare = () => useContext(CompareContext);
