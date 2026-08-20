import React, { useState } from 'react';
import { HelpCircle, Phone, ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

interface FaqPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'repair', label: 'Computer Repair' },
    { id: 'business', label: 'Business Support' },
    { id: 'sales', label: 'Tech Sales & Setup' },
    { id: 'security', label: 'Virus & Security' },
    { id: 'general', label: 'Company & Location' },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Frequently Asked Questions' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Answers & Clarifications</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Frequently Asked Questions
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Find answers to common questions about computer repair, IT troubleshooting, business support, technology sales, and visiting On-Site Electronics in Boxford, MA.
            </p>
          </div>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Interactive Accordion with Live Search */}
          <FaqAccordion categoryFilter={selectedCategory} showSearch={true} />

          {/* Direct Assistance Box */}
          <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-heading font-bold text-slate-900 text-base">
                Have a specific question not covered here?
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                Speak directly with an experienced technician without waiting on hold.
              </p>
            </div>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="px-5 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm transition-colors shrink-0 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call (978) 887-6900</span>
            </a>
          </div>
        </div>
      </section>

      <CtaSection
        onNavigate={onNavigate}
        title="Ready to Get Your Computer or IT Issues Solved?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or request assistance online."
        primaryCtaText="Request Assistance"
      />
    </div>
  );
};
