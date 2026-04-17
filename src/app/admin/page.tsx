"use client";

import { useBalance } from '@/context/BalanceContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ChevronLeft } from 'lucide-react';

export default function AdminPage() {
    const { balance, setBalance } = useBalance();
    const [newBalance, setNewBalance] = useState(balance.toString());
    const [saved, setSaved] = useState(false);
    const router = useRouter();

    const handleSave = () => {
        const val = parseFloat(newBalance);
        if (!isNaN(val)) {
            setBalance(val);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }
    };

    return (
        <div style={{
            background: 'white',
            color: 'black',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            paddingTop: '60px',
            paddingLeft: '20px',
            paddingRight: '20px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px' }}>
                <button onClick={() => router.back()} style={{ padding: '8px 0', marginRight: '16px' }}>
                    <ChevronLeft size={28} />
                </button>
                <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>Update Balance</h1>
            </div>

            <p style={{ color: '#666', marginBottom: '16px', fontSize: '15px' }}>
                Manually override the current account balance across the application.
            </p>

            <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#999', marginBottom: '8px' }}>
                    Current Balance
                </label>
                <div style={{ background: '#f5f5f5', padding: '16px', borderRadius: '12px', fontSize: '18px', fontWeight: 700 }}>
                    ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#999', marginBottom: '8px' }}>
                    New Balance ($)
                </label>
                <input
                    type="number"
                    value={newBalance}
                    onChange={(e) => setNewBalance(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid #ddd',
                        fontSize: '18px',
                        fontWeight: 700,
                        outline: 'none',
                    }}
                />
            </div>

            <button
                onClick={handleSave}
                style={{
                    background: saved ? 'var(--cash-green)' : 'black',
                    color: 'white',
                    padding: '16px',
                    borderRadius: '26px',
                    fontSize: '18px',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'background 0.2s ease'
                }}
            >
                {saved ? (
                    <>
                        <Check size={20} />
                        Updated
                    </>
                ) : (
                    'Save Changes'
                )}
            </button>
        </div>
    );
}
