"use client";

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useBalance } from '@/context/BalanceContext';
import { X, HelpCircle, Delete, Check } from 'lucide-react';

function PinContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { pay } = useBalance();
    const amountStr = searchParams.get('amount') || '0';
    const contactName = searchParams.get('contact') || 'Unknown';
    const amount = parseFloat(amountStr);

    const [pin, setPin] = useState('');
    const [status, setStatus] = useState<'enter' | 'processing' | 'done'>('enter');

    const handleKeyPress = (key: string) => {
        if (pin.length >= 4) return;
        const newPin = pin + key;
        setPin(newPin);

        if (newPin.length === 4) {
            // Simulate PIN verification
            setStatus('processing');
            setTimeout(() => {
                pay(amount, contactName);
                setStatus('done');
            }, 1500);
        }
    };

    const handleDelete = () => {
        setPin(pin.slice(0, -1));
    };

    if (status === 'processing') {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', height: '100vh', background: 'white', color: 'black'
            }}>
                <div style={{
                    width: 48, height: 48, border: '4px solid #eee',
                    borderTopColor: 'var(--cash-green)', borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                }} />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                <p style={{ marginTop: 24, fontWeight: 700, color: '#999' }}>Processing...</p>
            </div>
        );
    }

    if (status === 'done') {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', height: '100vh', background: 'white', color: 'black',
                padding: 24
            }}>
                <div className="success-check" style={{ animation: 'bounceIn 0.5s ease' }}>
                    <Check size={32} color="white" strokeWidth={3} />
                </div>
                <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
                    You paid {contactName}
                </h1>
                <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 40 }}>
                    ${amountStr}
                </p>
                <button className="green-btn" style={{ width: '80%' }} onClick={() => router.push('/')}>
                    Done
                </button>
            </div>
        );
    }

    return (
        <div className="pin-screen">
            <div className="pin-header">
                <div style={{ width: 24 }} />
                <div style={{ display: 'flex', gap: 16 }}>
                    <button><HelpCircle size={22} color="#999" /></button>
                    <button onClick={() => router.back()}><X size={22} color="black" /></button>
                </div>
            </div>

            <h1 className="pin-title">Confirm your Cash PIN</h1>

            <div className="pin-dots">
                {[0, 1, 2, 3].map(i => (
                    <div key={i} className={`pin-dot ${i < pin.length ? 'filled' : ''}`} />
                ))}
            </div>

            <div className="pin-keypad">
                <div className="pin-keypad-grid">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                        <button
                            key={num}
                            className="pin-key"
                            onClick={() => handleKeyPress(num.toString())}
                        >
                            {num}
                        </button>
                    ))}
                    <div />
                    <button className="pin-key" onClick={() => handleKeyPress('0')}>0</button>
                    <button className="pin-key" onClick={handleDelete}>
                        <Delete size={22} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function PinPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PinContent />
        </Suspense>
    );
}
