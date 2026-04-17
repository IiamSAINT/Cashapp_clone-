"use client";

import { Wifi, Signal, Battery } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function StatusBar() {
    const pathname = usePathname();
    const isDarkText = pathname !== '/' && pathname !== '/pay';
    const textColor = isDarkText ? 'black' : 'white';

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 24px',
            fontSize: '15px',
            fontWeight: 600,
            color: textColor,
            zIndex: 1000,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            pointerEvents: 'none'
        }}>
            <div>9:41</div>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <Signal size={16} strokeWidth={2.5} />
                <Wifi size={16} strokeWidth={2.5} />
                <Battery size={20} style={{ transform: 'rotate(90deg)' }} />
            </div>
        </div>
    );
}
