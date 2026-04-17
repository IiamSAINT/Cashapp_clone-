"use client";

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Gift, Delete } from 'lucide-react';

const STOCK_DATA: Record<string, { name: string; change: string; changeColor: string; color: string }> = {
    META: { name: 'Meta', change: '↓ 0.56%', changeColor: '#e53935', color: '#4361EE' },
    TSLA: { name: 'Tesla', change: '↑ 0.42%', changeColor: '#00D632', color: '#1a1a1a' },
    AAPL: { name: 'Apple', change: '↑ 0.05%', changeColor: '#00D632', color: '#333' },
};

export default function StockDetailPage() {
    const router = useRouter();
    const params = useParams();
    const symbol = (params.symbol as string) || 'META';
    const stock = STOCK_DATA[symbol] || STOCK_DATA.META;

    const [timeFilter, setTimeFilter] = useState('1M');
    const [showBuySheet, setShowBuySheet] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState<number>(0);
    const presetAmounts = [1, 10, 20, 50, 100];

    const timeFilters = ['1D', '1W', '1M', '1Y', 'ALL'];

    // SVG path for stock chart
    const chartPath = "M0,140 C20,145 40,130 60,135 C80,140 100,120 120,115 C140,110 160,100 180,95 C200,105 220,90 240,85 C260,80 280,70 300,65 C320,55 340,50 360,45 C380,50 400,40 420,45 C440,50 460,35 480,30 C500,25 520,30 540,35";

    return (
        <div className="stock-detail-screen" style={{ overflowY: 'auto', height: '100vh' }}>
            {/* Header */}
            <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center' }}>
                <button className="back-btn" onClick={() => router.back()}>
                    <ChevronLeft size={24} color="black" />
                </button>
            </div>

            {/* Stock Info */}
            <div style={{ padding: '0 20px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <div className="stock-detail-icon" style={{ backgroundColor: stock.color }}>
                    {stock.name[0]}
                </div>
                <div>
                    <div className="stock-detail-name">{stock.name}</div>
                    <div className="stock-detail-change" style={{ color: stock.changeColor }}>
                        {stock.change}
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="stock-chart">
                <svg viewBox="0 0 540 160" preserveAspectRatio="none">
                    <path
                        d={chartPath}
                        fill="none"
                        stroke="#4361EE"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {/* Time Filters */}
            <div className="time-filters">
                {timeFilters.map(tf => (
                    <button
                        key={tf}
                        className={`time-filter-btn ${timeFilter === tf ? 'active' : ''}`}
                        onClick={() => setTimeFilter(tf)}
                    >
                        {tf}
                    </button>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="stock-actions">
                <button className="stock-action-btn active-press" onClick={() => setShowBuySheet(true)}>
                    Buy
                </button>
                <button className="stock-action-btn active-press">
                    Follow
                </button>
                <button className="stock-action-btn icon-only active-press">
                    <Gift size={20} />
                </button>
            </div>

            {/* News Section */}
            <div className="stock-news-section">
                <div className="stock-news-item">
                    <div className="stock-news-icon">C</div>
                    <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#999', marginBottom: 2 }}>CNBC</div>
                        <div className="stock-news-text">Latest market analysis and updates</div>
                    </div>
                </div>
                <div className="stock-news-item">
                    <div className="stock-news-icon" style={{ background: '#eee', color: '#333' }}>MW</div>
                    <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#999', marginBottom: 2 }}>Top Wall Street analysts</div>
                        <div className="stock-news-text">Expectations for upcoming earnings report</div>
                    </div>
                </div>
            </div>

            {/* Buy Sheet */}
            {showBuySheet && (
                <div className="buy-sheet-overlay" onClick={() => setShowBuySheet(false)}>
                    <div className="buy-sheet" onClick={e => e.stopPropagation()}>
                        <div className="buy-sheet-header">
                            <div className="buy-sheet-title">Buy {stock.name}</div>
                            <div className="buy-sheet-subtitle">One-Time Order</div>
                        </div>
                        <span className="buy-sheet-link">Change Order Type ▾</span>

                        <div className="preset-amounts">
                            {presetAmounts.map(amt => (
                                <button
                                    key={amt}
                                    className={`preset-btn ${selectedAmount === amt ? 'selected' : ''}`}
                                    onClick={() => setSelectedAmount(amt)}
                                >
                                    ${amt}
                                </button>
                            ))}
                            <button className="preset-btn">•••</button>
                        </div>

                        <button className="green-btn" onClick={() => setShowBuySheet(false)}>
                            Add
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
