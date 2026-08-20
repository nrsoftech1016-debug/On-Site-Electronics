import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronDown, 
  Wrench, 
  ShieldAlert, 
  Laptop, 
  Building2, 
  Home, 
  ShoppingBag, 
  Headphones,
  ArrowRight
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', route: '/' as PageRoute },
    { label: 'About', route: '/about' as PageRoute },
    { 
      label: 'Services', 
      route: '/services' as PageRoute,
      hasDropdown: true 
    },
    { label: 'Residential', route: '/residential-it' as PageRoute },
    { label: 'Business', route: '/business-it' as PageRoute },
    { label: 'Repair', route: '/computer-repair' as PageRoute },
    { label: 'Sales', route: '/technology-sales' as PageRoute },
    { label: 'Security', route: '/security' as PageRoute },
    { label: 'Reviews', route: '/reviews' as PageRoute },
    { label: 'Contact', route: '/contact' as PageRoute },
  ];

  const serviceSubItems = [
    { title: 'Computer Repair', desc: 'Hardware, slow PCs & diagnostic', route: '/computer-repair' as PageRoute, icon: Wrench },
    { title: 'Residential IT', desc: 'Personal & home technology help', route: '/residential-it' as PageRoute, icon: Home },
    { title: 'Business IT Support', desc: 'Workstations, network & maintenance', route: '/business-it' as PageRoute, icon: Building2 },
    { title: 'Virus & Security', desc: 'Malware removal & safety recovery', route: '/security' as PageRoute, icon: ShieldAlert },
    { title: 'Technology Sales', desc: 'Dell & Apple guidance & setup', route: '/technology-sales' as PageRoute, icon: ShoppingBag },
    { title: 'General IT Support', desc: 'Printers, email & troubleshooting', route: '/services/it-support' as PageRoute, icon: Headphones },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200">
      {/* Top Notification / Trust Bar */}
      <div className="bg-[#0F172A] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="inline-flex items-center gap-2 font-medium text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-400">Serving Customers Since 1985</span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-blue-950 text-blue-300 border border-blue-800">40+ Yrs</span>
            </span>
            <span className="hidden md:inline-block text-slate-700">|</span>
            <a 
              href="https://maps.google.com/?q=37+Georgetown+Rd,+Boxford,+MA+01921" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>37 Georgetown Rd, Boxford, MA 01921</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400 hidden lg:inline">Have a technology question?</span>
            <a 
              href={`tel:${COMPANY_INFO.phoneRaw}`} 
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-blue-300 transition-colors tracking-wide bg-blue-900/50 hover:bg-blue-900 px-2.5 py-0.5 rounded border border-blue-700/60"
            >
              <Phone className="w-3 h-3 text-blue-400" />
              <span>(978) 887-6900</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all duration-300 ${
          isScrolled ? 'py-2.5 shadow-md' : 'py-3.5 shadow-xs'
        }`}
        aria-label="Main Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-lg p-1"
            id="ose-brand-logo-btn"
          >
            {/* Custom Classic OSE Monogram Badge */}
            <div className="w-10 h-10 rounded-md bg-[#0F172A] flex flex-col items-center justify-center text-white font-extrabold shadow-sm border border-slate-700/60 group-hover:bg-blue-900 transition-colors duration-200">
              <span className="font-heading text-lg tracking-tight text-white leading-none font-black">OSE</span>
              <span className="text-[7px] text-blue-400 uppercase tracking-widest font-mono font-semibold mt-0.5">1985</span>
            </div>
            <div>
              <div className="font-heading font-extrabold text-slate-950 text-base tracking-tight leading-tight group-hover:text-blue-900 transition-colors">
                On-Site Electronics
              </div>
              <div className="text-[11px] text-slate-500 font-medium tracking-wide flex items-center gap-1.5">
                <span>Boxford, MA</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-slate-400">Technology Services</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-1 lg:space-x-1.5">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route || (item.route === '/services' && currentRoute.startsWith('/services'));
              
              if (item.hasDropdown) {
                return (
                  <div 
                    key={item.route} 
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavClick(item.route)}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive 
                          ? 'text-blue-900 bg-blue-50/80 font-semibold' 
                          : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-blue-900' : 'text-slate-400'}`} />
                    </button>

                    {/* Services Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-2.5 mt-1 grid grid-cols-1 gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                          Our Specialized Services
                        </div>
                        {serviceSubItems.map((sub) => {
                          const SubIcon = sub.icon;
                          return (
                            <button
                              key={sub.route}
                              onClick={() => handleNavClick(sub.route)}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50/70 transition-colors flex items-start gap-3 group"
                            >
                              <div className="p-1.5 rounded-md bg-slate-100 text-slate-700 group-hover:bg-blue-900 group-hover:text-white transition-colors mt-0.5">
                                <SubIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-800 group-hover:text-blue-900">
                                  {sub.title}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {sub.desc}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                        <div className="pt-2 border-t border-slate-100 mt-1">
                          <button
                            onClick={() => handleNavClick('/services')}
                            className="w-full text-center text-xs font-semibold text-blue-900 hover:text-blue-700 py-1.5 flex items-center justify-center gap-1"
                          >
                            <span>View All Services Directory</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-blue-900 bg-blue-50/80 font-semibold' 
                      : 'text-slate-700 hover:text-blue-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Right CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors"
              id="header-call-btn"
            >
              <Phone className="w-4 h-4 text-blue-700" />
              <span>Call OSE</span>
            </a>

            <button
              onClick={() => handleNavClick('/contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 shadow-sm hover:shadow rounded-lg transition-all"
              id="header-get-help-btn"
            >
              <span>Get IT Help</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-blue-900 bg-blue-50 border border-blue-200 rounded-lg sm:hidden"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 pb-3 mb-2 border-b border-slate-100">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 p-2.5 text-sm font-bold text-slate-900 bg-slate-100 rounded-lg border border-slate-200"
              >
                <Phone className="w-4 h-4 text-blue-700" />
                <span>(978) 887-6900</span>
              </a>
              <button
                onClick={() => handleNavClick('/contact')}
                className="flex items-center justify-center gap-1.5 p-2.5 text-sm font-bold text-white bg-blue-900 rounded-lg shadow-sm"
              >
                <span>Get IT Help</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-base font-medium flex items-center justify-between ${
                    currentRoute === item.route 
                      ? 'bg-blue-50 text-blue-900 font-semibold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {currentRoute === item.route && <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>}
                </button>
              ))}
            </div>

            <div className="pt-3 mt-2 border-t border-slate-100 text-xs text-slate-500 flex flex-col gap-1">
              <div className="flex items-center gap-1 text-slate-600 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>37 Georgetown Rd, Boxford, MA 01921</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Serving Boxford, Topsfield, Georgetown & surrounding communities since 1985.
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
