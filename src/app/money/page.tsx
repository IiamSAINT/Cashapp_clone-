"use client";

import { useState } from 'react';
import { ChevronRight, X, Check, Delete } from 'lucide-react';

type AddCashStep = 'none' | 'preset' | 'amount' | 'success';

export default function MoneyPage() {
    const [addCashStep, setAddCashStep] = useState<AddCashStep>('none');
    const [selectedAmount, setSelectedAmount] = useState<number>(0);
    const [customAmount, setCustomAmount] = useState('0');

    const presetAmounts = [1, 10, 20, 50, 100];

    const handlePresetSelect = (amount: number) => {
        setSelectedAmount(amount);
    };

    const handleAddFromPreset = () => {
        if (selectedAmount > 0) {
            setCustomAmount(selectedAmount.toString());
            setAddCashStep('amount');
        }
    };

    const handleAddFromAmount = () => {
        const val = parseFloat(customAmount);
        if (val > 0) {
            setSelectedAmount(val);
            setAddCashStep('success');
        }
    };

    const handleAmountKeyPress = (key: string) => {
        if (customAmount === '0') {
            if (key === '.') setCustomAmount('0.');
            else setCustomAmount(key);
        } else {
            if (key === '.' && customAmount.includes('.')) return;
            if (customAmount.replace('.', '').length >= 7) return;
            setCustomAmount(customAmount + key);
        }
    };

    const handleAmountDelete = () => {
        if (customAmount.length <= 1) setCustomAmount('0');
        else setCustomAmount(customAmount.slice(0, -1));
    };

    const resetAddCash = () => {
        setAddCashStep('none');
        setSelectedAmount(0);
        setCustomAmount('0');
    };

    return (
        <div className="money-screen">
            {/* Header */}
            <h1 className="money-title">Money</h1>

            {/* Balance Card */}
            <div className="balance-card">
                <div className="balance-header">
                    <span className="balance-label">Cash Balance</span>
                    <div className="routing-link">
                        <span>Account & Routing</span>
                        <ChevronRight size={14} />
                    </div>
                </div>
                <div className="balance-amount">$88.44</div>

                <div className="balance-actions">
                    <button className="balance-btn active-press" onClick={() => setAddCashStep('preset')}>
                        Add Cash
                    </button>
                    <button className="balance-btn active-press">
                        Cash Out
                    </button>
                </div>
            </div>

            {/* Tiles Grid */}
            <div className="tiles-grid">
                {/* Savings */}
                <div className="money-tile">
                    <div className="tile-header">
                        <span className="tile-name">Savings</span>
                        <ChevronRight size={16} color="#ccc" />
                    </div>
                    <div>
                        <div className="tile-value">$0.00</div>
                        <div className="tile-sub">Save for a goal</div>
                    </div>
                </div>

                {/* Bitcoin */}
                <div className="money-tile">
                    <div className="tile-header">
                        <span className="tile-name">Bitcoin</span>
                        <ChevronRight size={16} color="#ccc" />
                    </div>
                    <div>
                        <div className="sparkline-container">
                            <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                                <path d="M0,25 L8,22 L16,24 L24,20 L32,18 L40,15 L48,16 L56,12 L64,14 L72,8 L80,10 L88,6 L100,4" fill="none" stroke="#00BCD4" strokeWidth="2" />
                            </svg>
                        </div>
                        <div className="tile-value">$92.05</div>
                        <div className="tile-sub">↑ 0.50% today</div>
                    </div>
                </div>

                {/* Stocks */}
                <div className="money-tile">
                    <div className="tile-header">
                        <span className="tile-name">Stocks</span>
                        <ChevronRight size={16} color="#ccc" />
                    </div>
                    <div>
                        <div className="sparkline-container">
                            <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                                <path d="M0,20 L10,22 L18,16 L26,24 L34,18 L42,20 L50,14 L58,16 L66,10 L74,12 L82,8 L90,6 L100,4" fill="none" stroke="#9C27B0" strokeWidth="2" />
                            </svg>
                        </div>
                        <div className="tile-value">$2,995.85</div>
                        <div className="tile-sub">↓ 0.80% today</div>
                    </div>
                </div>

                {/* Free tax filing */}
                <div className="money-tile">
                    <div className="tile-header">
                        <span className="tile-name">Free tax filing</span>
                        <ChevronRight size={16} color="#ccc" />
                    </div>
                    <div style={{ flex: 1 }}></div>
                </div>
            </div>

            {/* Add Cash Bottom Sheet - Step 1: Preset Amounts */}
            {addCashStep === 'preset' && (
                <div className="bottom-sheet-overlay" onClick={resetAddCash}>
                    <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
                        <div className="bottom-sheet-title">Add Cash</div>
                        <div className="preset-amounts">
                            {presetAmounts.map((amt) => (
                                <button
                                    key={amt}
                                    className={`preset-btn ${selectedAmount === amt ? 'selected' : ''}`}
                                    onClick={() => handlePresetSelect(amt)}
                                >
                                    ${amt}
                                </button>
                            ))}
                            <button className="preset-btn" onClick={() => {
                                setCustomAmount('0');
                                setAddCashStep('amount');
                            }}>
                                •••
                            </button>
                        </div>
                        <button className="green-btn" onClick={handleAddFromPreset}>
                            Add
                        </button>
                    </div>
                </div>
            )}

            {/* Add Cash - Step 2: Custom Amount with Keypad */}
            {addCashStep === 'amount' && (
                <div className="deposit-screen">
                    <div className="deposit-header">
                        <button className="deposit-close" onClick={() => setAddCashStep('preset')}>
                            <X size={24} />
                        </button>
                        <span className="deposit-title">Add Cash</span>
                    </div>

                    <div className="deposit-amount-display">
                        <div className="deposit-amount">
                            <span className="deposit-dollar-sign">$</span>
                            <span>{customAmount}</span>
                        </div>
                    </div>

                    <div className="deposit-keypad">
                        <div className="deposit-keypad-grid">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <button
                                    key={num}
                                    className="deposit-key"
                                    onClick={() => handleAmountKeyPress(num.toString())}
                                >
                                    {num}
                                </button>
                            ))}
                            <button className="deposit-key" onClick={() => handleAmountKeyPress('.')}>.</button>
                            <button className="deposit-key" onClick={() => handleAmountKeyPress('0')}>0</button>
                            <button className="deposit-key" onClick={handleAmountDelete}>
                                <Delete size={22} />
                            </button>
                        </div>
                    </div>

                    <div className="deposit-footer">
                        <button className="green-btn" onClick={handleAddFromAmount}>
                            Add
                        </button>
                    </div>
                </div>
            )}

            {/* Add Cash - Step 3: Success */}
            {addCashStep === 'success' && (
                <div className="success-screen">
                    <button
                        onClick={resetAddCash}
                        style={{ position: 'absolute', top: 20, right: 20, color: 'black' }}
                    >
                        <X size={24} />
                    </button>

                    <div className="success-check" style={{ animation: 'bounceIn 0.5s ease' }}>
                        <Check size={32} color="white" strokeWidth={3} />
                    </div>

                    <div className="success-text">
                        You added ${selectedAmount} to your<br />Cash App
                    </div>

                    <div className="promo-card">
                        <h3>Get paid up to 2 days faster<br />with direct deposit</h3>
                        <button className="active-press">Get Started</button>
                    </div>

                    <div className="success-footer">
                        <button className="green-btn" onClick={resetAddCash}>
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
