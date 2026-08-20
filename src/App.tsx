/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ResidentialItPage } from './pages/ResidentialItPage';
import { BusinessItPage } from './pages/BusinessItPage';
import { ComputerRepairPage } from './pages/ComputerRepairPage';
import { TechnologySalesPage } from './pages/TechnologySalesPage';
import { SecurityPage } from './pages/SecurityPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => {
    const path = window.location.pathname as PageRoute;
    if (
      path === '/' ||
      path === '/about' ||
      path === '/services' ||
      path === '/residential-it' ||
      path === '/business-it' ||
      path === '/computer-repair' ||
      path === '/technology-sales' ||
      path === '/security' ||
      path === '/reviews' ||
      path === '/contact' ||
      path === '/faq' ||
      path.startsWith('/services/')
    ) {
      return path;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname as PageRoute;
      setCurrentRoute(path || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: PageRoute) => {
    setCurrentRoute(route);
    try {
      window.history.pushState({}, '', route);
    } catch {
      // Fallback for sandboxed frames if history is restricted
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to render the appropriate page
  const renderCurrentPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigateTo} />;
      case '/about':
        return <AboutPage onNavigate={navigateTo} />;
      case '/services':
        return <ServicesPage onNavigate={navigateTo} />;
      case '/residential-it':
        return <ResidentialItPage onNavigate={navigateTo} />;
      case '/business-it':
        return <BusinessItPage onNavigate={navigateTo} />;
      case '/computer-repair':
        return <ComputerRepairPage onNavigate={navigateTo} />;
      case '/technology-sales':
        return <TechnologySalesPage onNavigate={navigateTo} />;
      case '/security':
        return <SecurityPage onNavigate={navigateTo} />;
      case '/reviews':
        return <ReviewsPage onNavigate={navigateTo} />;
      case '/contact':
        return <ContactPage onNavigate={navigateTo} />;
      case '/faq':
        return <FaqPage onNavigate={navigateTo} />;
      
      // Individual Service Detail Pages
      case '/services/computer-repair':
        return <ServiceDetailPage serviceId="computer-repair" onNavigate={navigateTo} />;
      case '/services/virus-malware-removal':
        return <ServiceDetailPage serviceId="virus-malware-assistance" onNavigate={navigateTo} />;
      case '/services/data-recovery':
        return <ServiceDetailPage serviceId="data-recovery" onNavigate={navigateTo} />;
      case '/services/computer-upgrades':
        return <ServiceDetailPage serviceId="computer-upgrades" onNavigate={navigateTo} />;
      case '/services/it-support':
        return <ServiceDetailPage serviceId="it-support" onNavigate={navigateTo} />;
      case '/services/network-support':
        return <ServiceDetailPage serviceId="network-support" onNavigate={navigateTo} />;
      case '/services/business-it-support':
        return <ServiceDetailPage serviceId="business-it-support" onNavigate={navigateTo} />;

      default:
        return <NotFoundPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-900 selection:text-white">
      {/* Global Sticky Navigation */}
      <Navbar currentRoute={currentRoute} onNavigate={navigateTo} />

      {/* Main Content View with Smooth Render */}
      <main className="flex-1 w-full animate-in fade-in duration-200">
        {renderCurrentPage()}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
