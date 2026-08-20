import React from 'react';
import { 
  Wrench, 
  Cpu, 
  HardDrive, 
  ShieldAlert, 
  Laptop, 
  RotateCcw, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface ComputerRepairPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ComputerRepairPage: React.FC<ComputerRepairPageProps> = ({ onNavigate }) => {
  const repairSections = [
    {
      id: 'slow-computers',
      title: 'Slow Computers & Tune-Ups',
      icon: Cpu,
      desc: 'Diagnose performance bottlenecks, excessive background processes, fragmented operating systems, and failing storage drives. We determine whether optimization, an SSD upgrade, or replacement makes the most practical economic sense.',
      bullets: [
        'Removal of sluggish startup bloatware and unnecessary background tasks',
        'Operating system cleanup, registry tuning, and driver updates',
        'Thermal paste renewal and fan dust clearing for overheating systems'
      ]
    },
    {
      id: 'hardware-problems',
      title: 'Hardware Diagnostics & Component Repair',
      icon: Wrench,
      desc: 'Identify physical hardware faults involving components such as storage drives, system memory (RAM), power supplies, charging ports, laptop screens, motherboards, and cooling fans.',
      bullets: [
        'Testing and replacing failing Solid State Drives (SSDs) and Hard Drives',
        'Laptop DC jack power repair and battery replacements',
        'Screen replacement for cracked or glitching laptop displays'
      ]
    },
    {
      id: 'software-problems',
      title: 'Software & Operating System Troubleshooting',
      icon: RotateCcw,
      desc: 'Troubleshoot operating-system crashes, Windows Blue Screen of Death (BSOD), Mac kernel panics, failed system updates, driver conflicts, and application launch errors.',
      bullets: [
        'Boot loop and startup failure repairs without losing personal files',
        'Clean OS reinstallation with genuine licensing preserved',
        'Resolution of printer driver bugs and email client synchronization issues'
      ]
    },
    {
      id: 'virus-malware',
      title: 'Virus & Malware Eradication',
      icon: ShieldAlert,
      desc: 'Help identify and eliminate dangerous malware, spyware, browser hijackers, fake alert popups, and unauthorized background software while protecting sensitive files.',
      bullets: [
        'Deep scan and surgical removal of persistent infection scripts',
        'Browser reset and cleanup of unauthorized proxy configurations',
        'Verification of system file integrity post-cleanup'
      ]
    },
    {
      id: 'computer-upgrades',
      title: 'Computer Upgrades',
      icon: Laptop,
      desc: 'Improve existing systems where upgrading is more practical and cost-effective than replacing the entire computer. Transform slow machines with fast Solid State Drives (SSDs) and extra RAM.',
      bullets: [
        'Cloning your existing drive to an ultra-fast SSD with all files intact',
        'Doubling or quadrupling RAM memory for smooth multitasking',
        'Assessment of whether an upgrade or replacement is your best investment'
      ]
    },
    {
      id: 'data-recovery',
      title: 'Data & Recovery Assistance',
      icon: HardDrive,
      desc: 'Assist customers when important documents, spreadsheets, photos, and family records become inaccessible due to computer failure or operating system corruption, where technically feasible.',
      bullets: [
        'Safe file extraction from unbootable laptops and desktop systems',
        'Transfer of recovered files onto external backup storage',
        'Clear, realistic guidance without false recovery guarantees'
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
              items={[{ label: 'Computer Repair' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <Wrench className="w-3.5 h-3.5" />
              <span>Bench Diagnostics & Repairs</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Computer Repair You Can Trust
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Bring your computer to On-Site Electronics for thorough diagnosis and dependable repair. We examine the root cause of hardware and software issues and provide practical, honest advice before performing any work.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('repair-form-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="repair-hero-request-btn"
              >
                Request Computer Help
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

      {/* Repair Categories Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              What We Diagnose & Repair
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Serving Boxford and surrounding communities with 40+ years of hardware and operating system expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {repairSections.map((sec) => {
              const Icon = sec.icon;
              return (
                <div
                  key={sec.id}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between hover:border-blue-300 hover:bg-white hover:shadow-sm transition-all duration-200"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-950 mb-2">
                      {sec.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {sec.desc}
                    </p>

                    <ul className="space-y-2 text-xs text-slate-700 border-t border-slate-200/80 pt-4">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-100">
                    <button
                      onClick={() => {
                        const el = document.getElementById('repair-form-section');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Get Help With This Issue</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Realistic Data Recovery Notice Box */}
          <div className="mt-12 p-4 sm:p-5 rounded-xl bg-slate-100 border border-slate-300 text-xs sm:text-sm text-slate-700 flex items-start gap-3 max-w-4xl mx-auto">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-semibold mb-0.5">
                Realistic Assessment & Data Recovery Disclosure:
              </strong>
              While we have high success retrieving data from non-booting computers and corrupted file systems, recovery depends on the physical integrity of the storage platter or flash chips. We do not make false guarantees, and we always advise you openly on the best technical path forward.
            </div>
          </div>
        </div>
      </section>

      {/* How the Repair Process Works */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Our Straightforward Repair Process
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              No hidden fees, no unnecessary repairs, and no confusing technical jargon.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold text-sm flex items-center justify-center">
                1
              </div>
              <h4 className="font-heading font-bold text-slate-900 text-base">Check-In & Symptoms</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bring your device to 37 Georgetown Rd in Boxford or call us to describe what happened.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold text-sm flex items-center justify-center">
                2
              </div>
              <h4 className="font-heading font-bold text-slate-900 text-base">Bench Diagnostics</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We test the hardware components, drive health, and operating system to isolate the exact cause.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold text-sm flex items-center justify-center">
                3
              </div>
              <h4 className="font-heading font-bold text-slate-900 text-base">Clear Recommendations</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                We explain the findings clearly and discuss whether a repair, upgrade, or replacement makes the most sense.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <div className="w-8 h-8 rounded-full bg-blue-900 text-white font-bold text-sm flex items-center justify-center">
                4
              </div>
              <h4 className="font-heading font-bold text-slate-900 text-base">Repair & Verification</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                The repair is executed with precision, tested under load, and handed back ready to work reliably.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-20 bg-white" id="repair-form-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm initialService="Computer Repair" />
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Need Your Computer Diagnosed?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or bring your system to 37 Georgetown Rd, Boxford, MA."
        primaryCtaText="Request Computer Help"
      />
    </div>
  );
};
