import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const metadata = {
  title: 'ENVAC Energy Solutions | Innovative Energy Efficiency Technologies for Africa',
  description: 'Reducing Energy Consumption. Lowering Costs. Building a Sustainable Future.',
  keywords: 'Thermal Water Heaters, Storex BESS, ALMS, MBBS, Energy Efficiency Africa'
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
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
  );
}
