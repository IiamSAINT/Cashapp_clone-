"use client";

import { useBalance } from '@/context/BalanceContext';
import { Search } from 'lucide-react';

export default function ActivityPage() {
    const { transactions } = useBalance();

    return (
        <div className="activity-screen">
            <h1 className="page-title">Activity</h1>

            <div className="search-bar">
                <div className="search-icon-pos">
                    <Search size={18} />
                </div>
                <input
                    type="text"
                    placeholder="Search activity"
                    className="search-input"
                />
            </div>

            <div className="activity-list">
                {transactions.map((tx) => (
                    <div key={tx.id} className="activity-item">
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="activity-avatar">
                                {tx.image ? (
                                    <img src={tx.image} alt={tx.name} style={{ width: '30px', height: '30px', objectFit: 'contain', opacity: 0.8 }} />
                                ) : (
                                    <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#666' }}>{tx.name[0]}</span>
                                )}
                            </div>
                            <div className="activity-info">
                                <span className="activity-name">{tx.name}</span>
                                <span className="activity-date">{tx.date}</span>
                            </div>
                        </div>
                        <span className={`activity-amount ${tx.isPositive ? 'amount-pos' : ''}`}>
                            {tx.amount}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
