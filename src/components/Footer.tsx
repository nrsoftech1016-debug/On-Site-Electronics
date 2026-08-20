import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Upper Callout Strip */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 border-b border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-xl bg-blue-900/60 border border-blue-700/50 flex items-center justify-center text-blue-300 shrink-0 hidden sm:flex">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-heading font-bold text-lg sm:text-xl">
                Need reliable technology help right now?
              </h4>
              <p className="text-slate-400 text-sm mt-0.5">
                Speak directly with an experienced technician who understands your setup.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm transition-all shadow-md hover:shadow-blue-900/30"
              id="footer-call-action-btn"
            >
              <Phone className="w-4 h-4 text-blue-300" />
              <span>Call (978) 887-6900</span>
            </a>
            <button
              onClick={() => handleNav('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700 transition-colors"
              id="footer-request-action-btn"
            >
              <span>Request Assistance</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          
          {/* Col 1: OSE Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-[#0F172A] flex flex-col items-center justify-center text-white font-extrabold border border-slate-700">
                <span className="font-heading text-lg font-black text-white leading-none">OSE</span>
                <span className="text-[7px] text-blue-400 uppercase tracking-widest font-mono mt-0.5">1985</span>
              </div>
              <div>
                <div className="font-heading font-extrabold text-white text-base tracking-tight">
                  On-Site Electronics Inc.
                </div>
                <div className="text-[11px] text-blue-400 font-medium font-mono">
                  SERVING CUSTOMERS SINCE 1985
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              Technology support, computer repair, troubleshooting and technology sales for homes and businesses throughout Boxford and surrounding Massachusetts communities since 1985.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>40+ Years of Dependable Service</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => handleNav('/computer-repair')} className="hover:text-white transition-colors text-left">
                  Computer Repair & Diagnostics
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/it-support')} className="hover:text-white transition-colors text-left">
                  IT Support & Troubleshooting
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/business-it')} className="hover:text-white transition-colors text-left">
                  Business IT Support
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/residential-it')} className="hover:text-white transition-colors text-left">
                  Residential IT Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/security')} className="hover:text-white transition-colors text-left">
                  Virus & Security Assistance
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/technology-sales')} className="hover:text-white transition-colors text-left">
                  Technology Sales (Dell & Apple)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/computer-upgrades')} className="hover:text-white transition-colors text-left">
                  Computer Upgrades (SSD & RAM)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services/data-recovery')} className="hover:text-white transition-colors text-left">
                  Data Recovery Assistance
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-white transition-colors text-left">
                  About On-Site Electronics
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/reviews')} className="hover:text-white transition-colors text-left">
                  Customer Reviews & Feedback
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/faq')} className="hover:text-white transition-colors text-left">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition-colors text-left">
                  Contact & Location
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/services')} className="hover:text-white transition-colors text-left">
                  All Services Directory
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider">
              Contact & Location
            </h4>
            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <div>
                  <div className="text-slate-200 font-medium">{COMPANY_INFO.name}</div>
                  <div>37 Georgetown Rd</div>
                  <div>Boxford, MA 01921</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a 
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="text-white font-semibold hover:text-blue-300 transition-colors"
                >
                  (978) 887-6900
                </a>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300">Serving customers since 1985</span>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=37+Georgetown+Rd,+Boxford,+MA+01921"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Get Driving Directions</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Local Service Areas Strip */}
        <div className="mt-10 pt-6 border-t border-slate-800/80">
          <div className="text-xs text-slate-400 mb-2 font-medium">
            Serving Boxford and Surrounding Communities:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {COMPANY_INFO.serviceAreas.map((area) => (
              <span 
                key={area} 
                className="text-xs bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-md"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; 2026 On-Site Electronics Inc. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Boxford, Massachusetts</span>
            <span>&bull;</span>
            <button onClick={() => handleNav('/contact')} className="hover:underline">
              Get Assistance
            </button>
            <span>&bull;</span>
            <button onClick={() => handleNav('/faq')} className="hover:underline">
              FAQ
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
