"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, CreditCard, DollarSign, Search, Clock } from 'lucide-react';

export default function BottomNav() {
    const pathname = usePathname();

    // Hide bottom nav on sub-routes
    const hiddenRoutes = ['/pay', '/request', '/pin'];
    const shouldHide = hiddenRoutes.some(r => pathname.startsWith(r));
    if (shouldHide) return null;

    const navItems = [
        { name: 'Home', href: '/money', icon: Home },
        { name: 'Card', href: '/card', icon: CreditCard },
        { name: 'Pay', href: '/', icon: DollarSign, isCenter: true },
        { name: 'Investing', href: '/investing', icon: Search },
        { name: 'Activity', href: '/activity', icon: Clock },
    ];

    const isGreenTheme = pathname === '/';

    const getIconColor = (isActive: boolean) => {
        if (isGreenTheme) return isActive ? 'white' : 'rgba(255,255,255,0.6)';
        return isActive ? 'black' : '#999';
    };

    const containerStyle = isGreenTheme
        ? { backgroundColor: 'var(--cash-green)', borderTop: 'none' }
        : { backgroundColor: 'white', borderTop: '1px solid #eee' };

    return (
        <nav className="bottom-nav" style={containerStyle}>
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                const color = getIconColor(isActive);

                if (item.isCenter) {
                    return (
                        <div key={item.name} className="center-pay-btn-container">
                            <Link
                                href={item.href}
                                className="center-pay-btn"
                                style={isGreenTheme
                                    ? { backgroundColor: 'white', color: 'var(--cash-green)' }
                                    : { backgroundColor: 'var(--cash-green)', color: 'white' }
                                }
                            >
                                <Icon size={28} strokeWidth={3} />
                            </Link>
                        </div>
                    );
                }

                return (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                        style={{ color }}
                    >
                        <Icon size={24} strokeWidth={isActive ? 2.5 : 1.8} />
                    </Link>
                );
            })}
        </nav>
    );
}
