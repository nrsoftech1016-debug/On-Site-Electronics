import React from 'react';
import { 
  ShoppingBag, 
  Laptop, 
  Building2, 
  CheckCircle2, 
  HelpCircle, 
  Phone, 
  ArrowRight, 
  ShieldCheck,
  Cpu,
  Monitor,
  PackageCheck
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface TechnologySalesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const TechnologySalesPage: React.FC<TechnologySalesPageProps> = ({ onNavigate }) => {
  const salesGuidance = [
    {
      title: 'Dell Desktops & Laptops',
      desc: 'Expert guidance on Dell systems for home use, remote professionals, and commercial business offices. We recommend hardware engineered for longevity and productivity.',
      points: [
        'Dell OptiPlex & Inspiron desktop towers',
        'Dell Latitude & XPS business and mobile laptops',
        'Multi-display and docking station compatibility'
      ]
    },
    {
      title: 'Apple Mac & iPad Guidance',
      desc: 'Selecting the right Apple silicon hardware (MacBook Air, MacBook Pro, Mac mini, iMac, and iPad) based on your creative or everyday computing needs.',
      points: [
        'Mac system sizing for photography, business, or daily browsing',
        'Seamless iCloud & Time Machine backup configurations',
        'Migration of data from older Macs or Windows systems'
      ]
    },
    {
      title: 'Business Hardware Procurement',
      desc: 'Equipping new employees or upgrading office workstations without overspending on unnecessary enterprise tier bloatware.',
      points: [
        'Consistent workstation deployments across team members',
        'Commercial warranty and durability considerations',
        'Network-ready printer and storage peripheral pairing'
      ]
    },
    {
      title: 'Complete Unboxing & Setup Assistance',
      desc: 'We unbox, update the operating system, strip out trial bloatware, configure virus protection, and transfer all your files so it is truly ready to work.',
      points: [
        'Full data migration from your old computer',
        'Clean operating system setup without annoying popups',
        'Email, printer, and browser bookmark setup'
      ]
    }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Technology Sales' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Purchasing Guidance & Setup</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              The Right Technology Starts With the Right Advice
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Buying a new computer should not mean guessing which specifications you need. OSE helps customers choose technology based on how they actually plan to use it.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('sales-form-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="sales-hero-request-btn"
              >
                Talk to Us Before You Buy
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Call (978) 887-6900</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Guidance Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Tailored Hardware & Guidance
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Avoid buying underpowered hardware or overpaying for features you will never use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {salesGuidance.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-7 hover:border-blue-300 hover:bg-white hover:shadow-sm transition-all duration-200"
              >
                <h3 className="text-xl font-bold font-heading text-slate-950 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {item.desc}
                </p>

                <ul className="space-y-2 text-xs text-slate-700 border-t border-slate-200/80 pt-4">
                  {item.points.map((p, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Value comparison box */}
          <div className="mt-14 p-8 rounded-2xl bg-blue-950 text-white shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
              <div>
                <span className="text-xs font-mono uppercase text-blue-300 font-bold block mb-1">
                  1. Needs Evaluation
                </span>
                <h4 className="text-base font-bold text-white mb-1">We Assess Your Workflow</h4>
                <p className="text-xs text-slate-300">
                  Whether for simple email, photo management, or office accounting, we pinpoint the right processor, memory, and storage specs.
                </p>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-blue-300 font-bold block mb-1">
                  2. Genuine Procurement
                </span>
                <h4 className="text-base font-bold text-white mb-1">Reliable Brands</h4>
                <p className="text-xs text-slate-300">
                  We source genuine Dell desktops/laptops and Apple hardware built to last.
                </p>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-blue-300 font-bold block mb-1">
                  3. Turnkey Hand-Off
                </span>
                <h4 className="text-base font-bold text-white mb-1">Ready to Use Instantly</h4>
                <p className="text-xs text-slate-300">
                  All your photos, documents, and programs transferred smoothly with zero trial clutter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200" id="sales-form-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm initialService="New Computer" />
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Planning to Purchase a New Computer?"
        subtitle="Call On-Site Electronics at (978) 887-6900 before making your purchase for practical, honest guidance."
        primaryCtaText="Talk to Us Before You Buy"
      />
    </div>
  );
};
