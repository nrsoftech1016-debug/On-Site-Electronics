import React from 'react';
import { 
  ShieldAlert, 
  AlertOctagon, 
  Lock, 
  EyeOff, 
  RotateCcw, 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  FileWarning, 
  HelpCircle 
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { CtaSection } from '../components/CtaSection';

interface SecurityPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const SecurityPage: React.FC<SecurityPageProps> = ({ onNavigate }) => {
  const securityIssues = [
    {
      title: 'Malware & Spyware Infiltration',
      desc: 'Invasive scripts that run covertly in the background, consuming CPU resources, intercepting web searches, and recording sensitive user actions.',
      icon: ShieldAlert
    },
    {
      title: 'Tech Support Scams & Fake Popups',
      desc: 'Aggressive full-screen browser warnings claiming your computer is locked or calling fake 800 phone numbers. We clean these out completely.',
      icon: AlertOctagon
    },
    {
      title: 'Compromised Computers & Rogue Access',
      desc: 'Investigating unauthorized remote access software (e.g. AnyDesk/TeamViewer sessions initiated by impostors) and securing your system.',
      icon: EyeOff
    },
    {
      title: 'System Instability & Crashing',
      desc: 'Damaged system registries, corrupted boot records, and unpatched vulnerabilities caused by malicious payloads.',
      icon: RotateCcw
    },
    {
      title: 'Unwanted Software & Adware',
      desc: 'Bundled junk programs that slow down browsing, inject unwanted ads into websites, and alter your default search engine.',
      icon: FileWarning
    },
    {
      title: 'Identity & Account Security Concerns',
      desc: 'Guidance on updating critical passwords, enabling multi-factor authentication, and securing email accounts after a suspected breach.',
      icon: Lock
    }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Security & Troubleshooting' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800 text-red-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Security Assistance & Virus Recovery</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              When Technology Goes Wrong, <br />
              <span className="text-blue-400">Get Help Quickly.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              If your computer is acting erratically, displaying alarming warnings, or showing signs of unauthorized access, OSE provides calm, methodical security troubleshooting and virus removal.
            </p>

            <div className="pt-6 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('security-form-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                id="security-hero-request-btn"
              >
                Get Security Assistance
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Urgent Help: (978) 887-6900</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Warning-Style Information Panel (Mandatory requirement from prompt) */}
      <section className="py-8 bg-amber-50 border-b border-amber-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-white border border-amber-300/80 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
              <AlertOctagon className="w-6 h-6 text-amber-700" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-amber-950 text-base sm:text-lg">
                Important Security Advisory
              </h3>
              <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
                If you believe your computer or accounts have been compromised, stop entering sensitive information and contact a qualified technology professional as soon as possible.
              </p>
              <p className="text-slate-600 text-xs mt-1">
                Do not allow unfamiliar callers to access your computer remotely or purchase gift cards for fictitious technical support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Security Issues Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Threats & Issues We Resolve
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Pragmatic diagnostic scans, removal of persistent threats, and system repairs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {securityIssues.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7 hover:border-blue-300 hover:bg-white hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-950 mb-2">
                    {sec.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {sec.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What to do if compromised checklist */}
      <section className="py-16 bg-slate-100/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-2xl font-bold font-heading text-slate-950">
                Immediate Steps If You Suspect An Infection:
              </h3>
              <p className="text-slate-600 text-sm">
                Follow these safe precautions before bringing your machine to OSE:
              </p>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700 pt-2">
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Disconnect from the Internet:</strong> Turn off Wi-Fi or unplug your Ethernet cable to prevent external communication.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Do NOT Call Numbers on Popups:</strong> Popups with sirens or claiming to be "Microsoft Support" are fraudulent.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Call OSE at (978) 887-6900:</strong> We will inspect the hard drive safely on our diagnostic bench.
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7" id="security-form-section">
              <ContactForm initialService="Virus / Malware" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Need Virus or Security Assistance?"
        subtitle="Call On-Site Electronics at (978) 887-6900 or bring your computer to 37 Georgetown Rd in Boxford."
        primaryCtaText="Get Security Assistance"
      />
    </div>
  );
};
