import React from 'react';
import { Phone, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';

interface CtaSectionProps {
  title?: string;
  subtitle?: string;
  primaryCtaText?: string;
  onNavigate: (route: PageRoute) => void;
  showEmergencyNotice?: boolean;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  title = 'Have a Technology Problem? Let’s Solve It.',
  subtitle = 'Get in touch with On-Site Electronics today. We provide practical, dependable solutions for homes and businesses throughout Boxford and the North Shore.',
  primaryCtaText = 'Get IT Help',
  onNavigate,
  showEmergencyNotice = false
}) => {
  return (
    <section className="py-16 bg-[#0F172A] text-white relative overflow-hidden border-t border-slate-800">
      {/* Geometric balance grid pattern */}
      <div className="absolute inset-0 geo-grid-pattern-dark opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-blue-400 text-xs font-mono uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Serving Customers Since 1985</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight mb-4 leading-tight">
            {title}
          </h2>

          <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                onNavigate('/contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
              id="cta-section-primary-btn"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 transition-colors flex items-center justify-center gap-2.5"
              id="cta-section-call-btn"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              <span>Call (978) 887-6900</span>
            </a>
          </div>

          {showEmergencyNotice && (
            <div className="mt-8 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>Direct personal attention &bull; 37 Georgetown Rd, Boxford, MA</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
