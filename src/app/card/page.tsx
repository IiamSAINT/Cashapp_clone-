"use client";

import { MoreHorizontal, Plus } from 'lucide-react';

export default function CardPage() {
    return (
        <div className="card-screen">
            <h1 className="screen-title">Cash Card</h1>

            {/* Card Visualization */}
            <div className="digital-card">
                <div className="card-chip" />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div className="card-number">
                        •••• •••• •••• 1234
                    </div>
                    <div className="card-visa">
                        VISA
                    </div>
                </div>

                <div className="card-signature">
                    Saint
                </div>
            </div>

            {/* Actions */}
            <div className="card-actions">
                <button className="pill-btn">
                    <span>Edit Design</span>
                </button>
                <button className="pill-icon-btn">
                    <MoreHorizontal />
                </button>
            </div>

            {/* Boosts Carousel */}
            <div className="boosts-section">
                <div className="section-header">
                    <span className="section-title">Boosts</span>
                    <span className="section-action">Add Boost</span>
                </div>

                <div className="boost-carousel no-scrollbar">
                    {/* Add Boost Card */}
                    <div className="boost-card add">
                        <Plus size={32} />
                        <span style={{ fontWeight: 600 }}>Add</span>
                    </div>

                    {/* Mock Boosts */}
                    {[
                        { name: 'Coffee', discount: '10% off' },
                        { name: 'Grocery', discount: '5% off' },
                        { name: 'Target', discount: '$5 off' }
                    ].map((boost, i) => (
                        <div key={i} className="boost-card">
                            <div className="boost-icon" />
                            <div>
                                <div className="boost-discount">{boost.discount}</div>
                                <div className="boost-name">{boost.name}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
