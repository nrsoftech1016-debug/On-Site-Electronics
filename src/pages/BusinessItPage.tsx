import React from 'react';
import { 
  Building2, 
  Wrench, 
  ShieldCheck, 
  Network, 
  HardDrive, 
  Cpu, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  Briefcase, 
  Clock, 
  ShieldAlert,
  Server
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO, CORPORATE_EXPERIENCE } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface BusinessItPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const BusinessItPage: React.FC<BusinessItPageProps> = ({ onNavigate }) => {
  const businessServices = [
    { title: 'Workstation Troubleshooting', desc: 'Fast diagnostic and hardware repair for employee desktops and laptops.', icon: Wrench },
    { title: 'Hardware & Network Support', desc: 'Local routers, switches, network printers, Wi-Fi stability, and shared drive access.', icon: Network },
    { title: 'System Maintenance & Upgrades', desc: 'Preventative OS updates, memory expansions, and high-performance SSD upgrades.', icon: Cpu },
    { title: 'Technology Purchasing Guidance', desc: 'Dell business desktops, laptops, servers, and multi-monitor setups tailored to your staff.', icon: Briefcase },
    { title: 'Data Redundancy & Backups', desc: 'Local and cloud backup configurations to safeguard critical business financial and client data.', icon: HardDrive },
    { title: 'Security & Malware Cleanup', desc: 'Rapid response to isolate infected workstations and ensure business operations stay secure.', icon: ShieldAlert },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Business IT' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Small & Medium Business Technology</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Technology Support for Your Business
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Your technology should help your business operate—not become another problem to manage. OSE provides practical technology support for small and medium-sized businesses and has experience working within larger corporate and organizational environments.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('business-contact-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="business-hero-get-help-btn"
              >
                Talk to OSE About Your Business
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

      {/* Business Core Pillars */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Business IT Services Tailored to Your Workflow
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Practical technical backing without mandatory rigid contracts or enterprise overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessServices.map((srv, idx) => {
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

      {/* Demanding Environments Experience */}
      <section className="py-16 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold block mb-2">
              Verified Technical Background
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Enterprise & Organizational Depth
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
              In addition to supporting local practices, contractors, and offices, OSE has experience supporting complex environments including Nike, Converse, Lowe's, Home Depot, Philips Healthcare, and municipal government systems.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CORPORATE_EXPERIENCE.map((org, idx) => (
              <div key={idx} className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl text-center">
                <div className="font-bold text-white text-sm">{org.name}</div>
                <div className="text-[10px] text-blue-400 mt-1 uppercase font-mono">{org.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-20 bg-slate-50" id="business-contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Why Local Businesses Trust OSE</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
                Direct Communication When It Counts
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                When a key workstation fails during payroll or your office network drops during business hours, you need an experienced technician who answers the phone immediately and knows how to resolve the problem.
              </p>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>No complicated tier-1 call center scripts</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Dell commercial workstation configurations & setup</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Practical recommendations that respect business budgets</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm initialService="Business IT" />
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Let's Discuss Your Business IT Support Needs"
        subtitle="Call On-Site Electronics at (978) 887-6900 or schedule an exploratory consultation."
        primaryCtaText="Talk to OSE About Your Business"
      />
    </div>
  );
};
