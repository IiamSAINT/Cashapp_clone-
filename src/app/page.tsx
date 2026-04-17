"use client";

import { useState } from 'react';
import { Delete } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [amount, setAmount] = useState('0');
  const router = useRouter();

  const handlePress = (val: string) => {
    if (amount === '0') {
      if (val === '.') setAmount('0.');
      else setAmount(val);
    } else {
      if (val === '.' && amount.includes('.')) return;
      if (amount.replace('.', '').length >= 9) return;
      setAmount(amount + val);
    }
  };

  const handleDelete = () => {
    if (amount.length === 1) setAmount('0');
    else setAmount(amount.slice(0, -1));
  };

  const handleRequest = () => {
    if (amount === '0') return;
    router.push(`/request?amount=${amount}`);
  };

  const handlePay = () => {
    if (amount === '0') return;
    router.push(`/pay?amount=${amount}`);
  };

  // Dynamic font sizing
  const fontSize = amount.length > 5 ? '3.5rem' : amount.length > 3 ? '4.5rem' : '5.5rem';

  return (
    <div className="keypad-screen" style={{ backgroundColor: 'var(--cash-green)' }}>

      {/* Amount Display */}
      <div className="amount-display-area">
        <div className="amount-text" style={{ fontSize, color: 'white' }}>
          <span style={{ fontSize: '0.45em', marginRight: '2px', verticalAlign: 'super' }}>$</span>
          <span>{amount}</span>
        </div>

        <div className="currency-selector">
          <span>USD</span>
          <span style={{ fontSize: '10px' }}>▼</span>
        </div>
      </div>

      {/* Keypad */}
      <div className="keypad-container">
        <div className="keypad-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((num) => (
            <button
              key={num}
              onClick={() => handlePress(num.toString())}
              className="keypad-btn"
            >
              {num}
            </button>
          ))}
          <button onClick={handleDelete} className="keypad-btn">
            <Delete size={24} />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons-row">
          <button
            onClick={handleRequest}
            className="action-btn active-press"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
          >
            Request
          </button>
          <button
            onClick={handlePay}
            className="action-btn active-press"
            style={{ backgroundColor: 'white', color: 'var(--cash-green)' }}
          >
            Pay
          </button>
        </div>
      </div>
    </div>
  );
}
