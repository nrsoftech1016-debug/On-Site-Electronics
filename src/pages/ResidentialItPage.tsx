import React from 'react';
import { 
  Home, 
  Laptop, 
  Wrench, 
  ShieldAlert, 
  HardDrive, 
  Cpu, 
  ShoppingBag, 
  Headphones, 
  CheckCircle2, 
  Phone, 
  ArrowRight,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface ResidentialItPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ResidentialItPage: React.FC<ResidentialItPageProps> = ({ onNavigate }) => {
  const residentialServices = [
    { title: 'Computer & Laptop Repair', desc: 'Hardware fixes, broken screens, power issues, and crash resolution.', icon: Laptop },
    { title: 'Virus & Malware Removal', desc: 'Eliminate popups, browser redirects, spyware, and security concerns.', icon: ShieldAlert },
    { title: 'Speed & SSD Upgrades', desc: 'Make an older, sluggish computer run significantly faster than new.', icon: Cpu },
    { title: 'Data Recovery Assistance', desc: 'Help extracting precious family photos, tax files, and important documents.', icon: HardDrive },
    { title: 'New Computer Setup', desc: 'Unboxing, configuration, bloatware removal, and seamless data transfer.', icon: ShoppingBag },
    { title: 'Wi-Fi & Home Network Help', desc: 'Resolve dead zones, router setup, and printer connection issues.', icon: Headphones },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Residential IT' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <Home className="w-3.5 h-3.5" />
              <span>Home & Personal Technology</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Technology Help Without the Technical Jargon
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Computers and technology can become frustrating quickly when something stops working. OSE provides personal technology support for homeowners and individuals who need help diagnosing, repairing, upgrading or securing their devices.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('residential-contact-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="residential-hero-get-help-btn"
              >
                Get Help With Your Computer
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

      {/* Services Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Comprehensive Residential Support Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              We help with desktop computers, laptops, Macs, home Wi-Fi, printers, and data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {residentialServices.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div 
                  key={idx}
                  className="bg-slate-50 rounded-xl border border-slate-200 p-6 hover:bg-white hover:border-blue-300 hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Common Home Symptoms & Solutions */}
      <section className="py-16 bg-slate-100/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Common Frustrations We Fix</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
                Is Your Home Computer Experiencing Any of These?
              </h2>

              <ul className="space-y-3 text-sm text-slate-700 pt-2">
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Extremely slow startup or frozen applications</strong>
                    An SSD upgrade or system cleanout can restore lightning-fast speeds.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">Fake virus popups or ransom warnings</strong>
                    Do not call the 800 numbers on your screen. Bring it to OSE for safe cleaning.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">New computer sitting in a box</strong>
                    We transfer all your bookmarks, emails, documents, and pictures with zero hassle.
                  </div>
                </li>
              </ul>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-6" id="residential-contact-section">
              <ContactForm initialService="Computer Repair" />
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Ready to Get Your Home Computer Working Properly?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or visit 37 Georgetown Rd in Boxford."
        primaryCtaText="Get Help With Your Computer"
      />
    </div>
  );
};
