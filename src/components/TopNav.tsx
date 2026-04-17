"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function TopNav() {
    const pathname = usePathname();

    // Only show on keypad (home) page
    if (pathname !== '/') return null;

    const iconColor = 'white';
    const btnBg = 'rgba(255,255,255,0.2)';

    return (
        <header className="top-nav">
            <Link href="/admin" className="nav-icon-btn" style={{ backgroundColor: btnBg, color: iconColor }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7V5a2 2 0 012-2h2" />
                    <path d="M17 3h2a2 2 0 012 2v2" />
                    <path d="M21 17v2a2 2 0 01-2 2h-2" />
                    <path d="M7 21H5a2 2 0 01-2-2v-2" />
                </svg>
            </Link>
        </header>
    );
}
