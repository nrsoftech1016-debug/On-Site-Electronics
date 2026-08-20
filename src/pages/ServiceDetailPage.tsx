import React from 'react';
import { 
  Wrench, 
  Cpu, 
  HardDrive, 
  ShieldAlert, 
  ShoppingBag, 
  Building2, 
  Headphones, 
  Wifi, 
  CheckCircle2, 
  Phone, 
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { PageRoute, ServiceItem } from '../types';
import { SERVICES_DATA, COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface ServiceDetailPageProps {
  serviceId: string;
  onNavigate: (route: PageRoute) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, onNavigate }) => {
  // Find matching service or fallback
  const service: ServiceItem = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return Wrench;
      case 'Headphones': return Headphones;
      case 'ShieldAlert': return ShieldAlert;
      case 'Cpu': return Cpu;
      case 'ShoppingBag': return ShoppingBag;
      case 'Building2': return Building2;
      case 'HardDrive': return HardDrive;
      case 'Wifi': return Wifi;
      default: return Wrench;
    }
  };

  const IconComponent = getIcon(service.icon);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[
                { label: 'Services', route: '/services' },
                { label: service.title }
              ]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <IconComponent className="w-3.5 h-3.5" />
              <span>Specialized Technical Capability</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              {service.title}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              {service.shortDescription}
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('detail-form-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="service-detail-cta-btn"
              >
                Request This Service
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

      {/* Main Content Details */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Description & Features */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-bold font-heading text-slate-950 mb-3">
                  Service Overview & Scope
                </h2>
                <p className="text-slate-700 text-base leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              {/* What We Cover */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7">
                <h3 className="text-lg font-bold font-heading text-slate-900 mb-4">
                  Key Capabilities Included:
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Symptoms if available */}
              {service.commonIssues && service.commonIssues.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold font-heading text-slate-900">
                    Common Symptoms We Address:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.commonIssues.map((issue, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-700">
                        &bull; {issue}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Who it is for */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-sm text-slate-800">
                <strong className="text-blue-900 block font-semibold mb-1">Who This Service Is For:</strong>
                {service.whoItIsFor}
              </div>

              {/* Realistic Disclosure if Data Recovery */}
              {service.id === 'data-recovery' && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Data Recovery Note:</strong> We assist customers when important data becomes inaccessible due to software corruption or failing drives, where technically feasible. We do not make false guarantees regarding physically damaged drive heads or shattered platters.
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Interactive Intake Form */}
            <div className="lg:col-span-5" id="detail-form-section">
              <ContactForm initialService={service.title} />
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Ready to Get Started?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or visit us in Boxford, MA."
        primaryCtaText="Request Assistance"
      />
    </div>
  );
};
