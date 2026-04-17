"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { useBalance } from '@/context/BalanceContext';
import { Suspense, useState } from 'react';
import { Check, Loader2, X, ChevronDown, Download } from 'lucide-react';

const MOCK_CONTACTS = [
    { id: '1', name: 'Jay Z', tag: '$jc', color: '#00D632', verified: true },
    { id: '2', name: 'Diego', tag: '$dm', color: '#E65100' },
    { id: '3', name: 'Sandy G.', tag: '$sandy', color: '#E53935' },
];

function PayContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { pay } = useBalance();
    const amountStr = searchParams.get('amount') || '0';
    const amount = parseFloat(amountStr);

    const [step, setStep] = useState<'select' | 'processing' | 'receipt'>('select');
    const [selectedContact, setSelectedContact] = useState<typeof MOCK_CONTACTS[0] | null>(null);

    const handleSelect = (contact: typeof MOCK_CONTACTS[0]) => {
        setSelectedContact(contact);
        // Navigate to PIN confirmation
        router.push(`/pin?amount=${amountStr}&contact=${contact.name}`);
    };

    const handleDirectPay = () => {
        if (!selectedContact) return;
        setStep('processing');
        setTimeout(() => {
            pay(amount, selectedContact.name);
            setStep('receipt');
        }, 2000);
    };

    if (step === 'processing') {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', height: '100vh', background: 'white', color: 'black'
            }}>
                <Loader2 className="animate-spin" size={48} color="#999" />
                <p style={{ marginTop: 24, fontWeight: 700, fontSize: 18, color: '#999' }}>Sending...</p>
            </div>
        );
    }

    if (step === 'receipt') {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', height: '100vh', background: 'white', color: 'black'
            }}>
                <div className="success-check" style={{ animation: 'bounceIn 0.5s ease' }}>
                    <Check size={32} color="white" strokeWidth={3} />
                </div>
                <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>You paid {selectedContact?.name}</h1>
                <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 32 }}>${amountStr}</p>
                <button onClick={() => router.push('/')} className="green-btn" style={{ width: 'auto', padding: '0 40px' }}>
                    Done
                </button>
            </div>
        );
    }

    // Payment Details Screen
    return (
        <div className="pay-screen">
            {/* Header */}
            <div className="pay-header">
                <button onClick={() => router.back()}>
                    <X size={22} color="black" />
                </button>
                <div className="pay-amount-center">
                    <span className="pay-amount-text">${amountStr}</span>
                    <div className="pay-bank">
                        Bank of America<ChevronDown size={12} />
                    </div>
                </div>
                <button className="pay-button" onClick={handleDirectPay}>
                    Pay
                </button>
            </div>

            {/* Fields */}
            <div className="pay-fields">
                <div className="pay-field-row">
                    <span className="pay-field-label">To</span>
                    <input
                        type="text"
                        placeholder="Name, $Cashtag, Phone, Email"
                        className="pay-field-input"
                        autoFocus
                    />
                </div>
                <div className="pay-field-row">
                    <span className="pay-field-label">For</span>
                    <input
                        type="text"
                        placeholder="Add a note"
                        className="pay-field-input"
                    />
                </div>
            </div>

            {/* Send As */}
            <div className="send-as-row">
                <span className="send-as-label">Send as</span>
                <button className="send-as-btn active">Cash</button>
                <button className="send-as-btn inactive">
                    Gift Card <ChevronDown size={10} />
                </button>
                <button className="send-as-btn inactive">
                    Stock <ChevronDown size={10} />
                </button>
            </div>

            {/* Suggested */}
            <div className="suggested-header">SUGGESTED</div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {MOCK_CONTACTS.map(contact => (
                    <button
                        key={contact.id}
                        onClick={() => handleSelect(contact)}
                        className="contact-item active-press"
                    >
                        <div className="contact-avatar" style={{ backgroundColor: contact.color }}>
                            {contact.name[0]}
                            {contact.verified && (
                                <div className="contact-verified">
                                    <Check size={8} color="white" strokeWidth={4} />
                                </div>
                            )}
                        </div>
                        <div className="contact-info">
                            <span className="contact-name">{contact.name}</span>
                            <span className="contact-tag">{contact.tag}</span>
                        </div>
                        <div className="contact-download">
                            <Download size={18} color="#ccc" />
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default function PayPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PayContent />
        </Suspense>
    );
}
