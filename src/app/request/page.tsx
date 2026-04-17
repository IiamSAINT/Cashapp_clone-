"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useBalance } from '@/context/BalanceContext';
import { Suspense, useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

function RequestContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { addCash } = useBalance();
    const amountStr = searchParams.get('amount') || '0';
    const amount = parseFloat(amountStr);

    const [status, setStatus] = useState<'confirm' | 'processing' | 'success'>('confirm');

    const handleConfirm = () => {
        setStatus('processing');
        setTimeout(() => {
            addCash(amount);
            setStatus('success');
        }, 1500);
    };

    const handleDone = () => {
        router.push('/');
    };

    if (status === 'processing') {
        return (
            <div className="full-screen items-center justify-center bg-black text-white">
                <Loader2 className="animate-spin text-[var(--cash-green)]" size={48} />
                <p className="mt-4 font-bold">Adding Cash...</p>
            </div>
        );
    }

    if (status === 'success') {
        return (
            <div className="full-screen items-center justify-center bg-[var(--cash-green)] text-white">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[var(--cash-green)] mb-6 animate-bounce">
                    <Check size={48} strokeWidth={4} />
                </div>
                <h1 className="text-2xl font-bold mb-2">Cash Added</h1>
                <p className="font-bold text-xl mb-8">${amountStr}</p>

                <button onClick={handleDone} className="bg-white text-[var(--cash-green)] px-8 py-3 rounded-full font-bold active-press">
                    Done
                </button>
            </div>
        );
    }

    return (
        <div className="full-screen bg-black text-white p-6 pt-20">
            <div className="flex-1 flex flex-col items-center">
                <h1 className="text-3xl font-bold text-center mb-2">Add Cash</h1>
                <p className="text-gray-400 text-center mb-10">Add money to your Cash Balance?</p>

                <div className="text-6xl font-bold mb-12">
                    ${amountStr}
                </div>

                <div className="w-full max-w-sm grid gap-4">
                    <button onClick={handleConfirm} className="w-full h-14 bg-[var(--cash-green)] rounded-full font-bold text-white text-lg active-press">
                        Add ${amountStr}
                    </button>
                    <button onClick={() => router.back()} className="w-full h-14 bg-[#1a1a1a] rounded-full font-bold text-white text-lg active-press">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function RequestPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RequestContent />
        </Suspense>
    )
}
