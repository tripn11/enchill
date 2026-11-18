import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import '../styles/main.scss';

export const metadata: Metadata = {
  title: 'Enchill Nigeria | Innovative Energy Technologies for Africa',
  description: 'Reducing Energy Consumption. Lowering Costs. Building a Sustainable Future.',
  keywords: 'Thermal Water Heaters, Storex BESS, ALMS, Clean Energy Technologies Africa',
  icons: {
    icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicon/apple-touch-icon.png',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="app-root flex flex-col min-h-screen">
          {/* Root Layout Sticky Navigation Bar */}
          <Navbar />

          {/* Main Dynamic Page Content */}
          <main className="app-main-content flex-grow">
            {children}
          </main>

          {/* Root Layout Footer */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
