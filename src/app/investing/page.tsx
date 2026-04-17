"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Bell, Search } from 'lucide-react';

export default function InvestingPage() {
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);

    return (
        <div className="stocks-screen" onScroll={(e) => {
            setScrolled((e.target as HTMLElement).scrollTop > 100);
        }}
            style={{ overflowY: 'auto', height: '100vh' }}
        >
            {/* Header */}
            <div className="stocks-header">
                <button className="back-btn" onClick={() => router.push('/money')}>
                    <ChevronLeft size={24} color="black" />
                </button>
                <span className="stocks-header-title">Stocks</span>
                <button className="notification-btn">
                    <Bell size={22} />
                </button>
            </div>

            {/* Search */}
            <div className="stocks-search">
                <Search size={18} color="#999" />
                <span className="stocks-search-text">Search Stocks and Categories</span>
            </div>

            {/* Hero Section */}
            <div className="stocks-hero">
                <h2>Start investing<br />with just $1</h2>
                <p>Buy stocks in your favorite companies to give your money a chance to grow.</p>
            </div>

            {/* News Carousel */}
            <div className="news-carousel">
                <div className="news-card">
                    <div className="news-avatar">
                        <span style={{ fontSize: 9, fontWeight: 700, color: '#333' }}>MW</span>
                    </div>
                    <div>
                        <div className="news-source">MarketWatch • 8H AGO</div>
                        <div className="news-title">Expectations for Nvidia{`'`}s earnings are massive. Will they even matter?</div>
                    </div>
                </div>
                <div className="news-card">
                    <div className="news-avatar blue">C</div>
                    <div>
                        <div className="news-source">Top Wall Street</div>
                        <div className="news-title">pound the table on these stocks</div>
                    </div>
                </div>
            </div>

            {/* Category Tiles */}
            <div className="category-tiles">
                <div className="category-tile" style={{ background: '#C0392B' }}>
                    <div className="category-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <span className="category-label">Banking & Finance</span>
                </div>
                <div className="category-tile" style={{ background: '#C08940' }}>
                    <div className="category-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <rect x="2" y="7" width="20" height="14" rx="2" />
                            <path d="M16 3h-8l-2 4h12z" />
                        </svg>
                    </div>
                    <span className="category-label">Business Services</span>
                </div>
                <div className="category-tile" style={{ background: '#D4A017' }}>
                    <div className="category-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="12" x2="16" y2="12" />
                        </svg>
                    </div>
                    <span className="category-label">Energy</span>
                </div>
            </div>

            {/* Buy Stocks Button */}
            <button className="stocks-buy-btn active-press" onClick={() => router.push('/investing/META')}>
                Buy stocks
            </button>

            {/* Most Traded */}
            <div className="most-traded">
                <h3 className="most-traded-title">Most Traded Monthly</h3>
                <p className="most-traded-desc">
                    These stocks were bought and sold more over the last 30 days than any other stocks available on Cash App.
                </p>

                {[
                    { name: 'Meta', symbol: 'META', change: '↓ 1.70%', color: '#4361EE' },
                    { name: 'Tesla', symbol: 'TSLA', change: '↑ 0.42%', color: '#1a1a1a' },
                    { name: 'Apple', symbol: 'AAPL', change: '↑ 0.05%', color: '#333' },
                ].map(stock => (
                    <button
                        key={stock.symbol}
                        className="stock-row active-press"
                        onClick={() => router.push(`/investing/${stock.symbol}`)}
                        style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
                    >
                        <div className="stock-row-left">
                            <div className="stock-icon" style={{ backgroundColor: stock.color }}>
                                {stock.name[0]}
                            </div>
                            <span className="stock-name">{stock.name}</span>
                        </div>
                        <span className="stock-change">{stock.change}</span>
                    </button>
                ))}
            </div>

            {/* MarketWatch Ticker */}
            <div className="market-ticker">
                <div className="ticker-logo">
                    <span style={{ fontSize: 9, fontWeight: 700, color: '#333' }}>MW</span>
                </div>
                <span className="ticker-name">MarketWatch</span>
                <div style={{ flex: 1 }} />
                <div className="news-avatar blue" style={{ width: 32, height: 32 }}>C</div>
            </div>

            {/* Bottom padding */}
            <div style={{ height: 80 }} />
        </div>
    );
}
