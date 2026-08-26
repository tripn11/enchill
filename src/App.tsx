import React, { Suspense, lazy } from 'react';
import { NavigationProvider, usePathname } from './lib/navigation';
import RootLayout from './app/layout';
import GlobalLoading from './app/loading';
import NotFound from './app/not-found';

// Lazy load Next.js App Router page components
const HomePage = lazy(() => import('./app/page'));
const AboutPage = lazy(() => import('./app/about/page'));
const SingleSolutionPage = lazy(() => import('./app/solutions/[id]/page'));
const GalleryPage = lazy(() => import('./app/gallery/page'));
const ContactPage = lazy(() => import('./app/contact/page'));

function AppContent() {
  const pathname = usePathname();
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');

  const renderCurrentPage = () => {
    // Route: /
    if (!cleanPath || cleanPath === '' || cleanPath === 'home') {
      return (
        <Suspense fallback={<GlobalLoading />}>
          <HomePage />
        </Suspense>
      );
    }

    // Route: /about
    if (cleanPath === 'about') {
      return (
        <Suspense fallback={<GlobalLoading />}>
          <AboutPage />
        </Suspense>
      );
    }

    // Route: /solutions/[id] or /products/[id]
    if (cleanPath.startsWith('solutions/') || cleanPath.startsWith('products/')) {
      const parts = cleanPath.split('/');
      const id = parts[1] || 'nature-breeze';
      return (
        <Suspense fallback={<GlobalLoading />}>
          <SingleSolutionPage id={id} />
        </Suspense>
      );
    }

    // Route: /solutions or /products
    if (cleanPath === 'solutions' || cleanPath === 'products') {
      return (
        <Suspense fallback={<GlobalLoading />}>
          <SingleSolutionPage id="nature-breeze" />
        </Suspense>
      );
    }

    // Route: /gallery
    if (cleanPath.startsWith('gallery')) {
      return (
        <Suspense fallback={<GlobalLoading />}>
          <GalleryPage />
        </Suspense>
      );
    }

    // Route: /contact
    if (cleanPath === 'contact') {
      return (
        <Suspense fallback={<GlobalLoading />}>
          <ContactPage />
        </Suspense>
      );
    }

    // 404 Route
    return <NotFound />;
  };

  return <RootLayout>{renderCurrentPage()}</RootLayout>;
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
