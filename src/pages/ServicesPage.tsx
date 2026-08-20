import React, { useState } from 'react';
import { 
  Wrench, 
  Headphones, 
  ShieldAlert, 
  Cpu, 
  ShoppingBag, 
  Building2, 
  HardDrive, 
  Wifi, 
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Phone
} from 'lucide-react';
import { PageRoute } from '../types';
import { SERVICES_DATA, COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'core', label: 'Computer Repair & Diagnostics' },
    { id: 'business', label: 'Business IT Support' },
    { id: 'security', label: 'Security & Malware' },
    { id: 'sales', label: 'Technology Sales' },
  ];

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Services Directory' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <span>Comprehensive Capabilities</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Technology Services for Every Situation
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              From bench diagnostics and component upgrades to corporate network troubleshooting and new computer setups, On-Site Electronics delivers dependable technical solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section with Filter Pills */}
      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          {/* Quick Consultation Callout */}
          <div className="mt-14 bg-white rounded-2xl border border-slate-200 p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Not sure exactly what type of service you need?
              </h3>
              <p className="text-slate-600 text-sm">
                Describe the symptoms to an experienced technician. We will guide you to the right solution.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-5 py-3 rounded-lg bg-blue-900 text-white font-semibold text-sm hover:bg-blue-800 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>(978) 887-6900</span>
              </a>
              <button
                onClick={() => onNavigate('/contact')}
                className="px-5 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors"
              >
                Online Request
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Service Questions & Answers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Common questions regarding computer repairs, business support, upgrades, and purchasing.
            </p>
          </div>

          <FaqAccordion showSearch={false} limit={6} />
        </div>
      </section>

      {/* CTA Section */}
      <CtaSection
        onNavigate={onNavigate}
        title="Ready to Get Your Technology Sorted?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or schedule an intake request online."
        primaryCtaText="Request Service Assistance"
      />
    </div>
  );
};
