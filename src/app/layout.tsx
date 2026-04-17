import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Cash App',
  description: 'Cash App Clone',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Cash App',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#000000',
};

import BottomNav from '@/components/BottomNav';
import TopNav from '@/components/TopNav';
import StatusBar from '@/components/StatusBar';
import Pwa from '@/components/Pwa';
import { BalanceProvider } from '@/context/BalanceContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <BalanceProvider>
          <div className="full-screen">
            <Pwa />
            <StatusBar />
            <TopNav />
            <div className="main-content no-scrollbar">
              {children}
            </div>
            <BottomNav />
          </div>
        </BalanceProvider>
      </body>
    </html>
  );
}
