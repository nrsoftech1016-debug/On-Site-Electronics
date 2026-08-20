import React from 'react';
import { MapPin, Navigation, Phone, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { PageRoute } from '../types';

interface LocalSeoAreaProps {
  onNavigate: (route: PageRoute) => void;
}

export const LocalSeoArea: React.FC<LocalSeoAreaProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 bg-slate-100/70 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Local Community Service */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Local Service Area &bull; Boxford, MA</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Proudly Serving Boxford & Surrounding North Shore Communities
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Conveniently located at <strong>37 Georgetown Rd in Boxford</strong>, On-Site Electronics has provided personalized, in-person computer repair, hardware upgrades, technology sales, and IT support to homeowners and businesses throughout the Merrimack Valley and North Shore since 1985.
            </p>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <h4 className="font-heading font-bold text-slate-900 text-sm mb-3">
                Communities We Frequently Support:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-700">
                {COMPANY_INFO.serviceAreas.map((town) => (
                  <div key={town} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="font-medium">{town}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=37+Georgetown+Rd,+Boxford,+MA+01921"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm transition-colors shadow-xs"
                id="get-directions-local-btn"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-700" />
                <span>Call (978) 887-6900</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Map Card & Location Panel */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              {/* Map View / Embed Frame */}
              <div className="relative h-64 sm:h-72 w-full bg-slate-200 overflow-hidden">
                <iframe
                  title="On-Site Electronics Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2936.853315805561!2d-70.99977592398867!3d42.66444897116631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e31a89c748c187%3A0xb2b64d60c41031d2!2s37%20Georgetown%20Rd%2C%20Boxford%2C%20MA%2001921!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter contrast-[0.95] saturate-[0.9]"
                ></iframe>

                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  <span>37 Georgetown Rd, Boxford</span>
                </div>
              </div>

              {/* Card Details Footer */}
              <div className="p-5 sm:p-6 bg-white border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-heading font-bold text-slate-950 text-base">
                    On-Site Electronics Inc.
                  </h4>
                  <p className="text-slate-500 text-xs mt-0.5">
                    37 Georgetown Rd, Boxford, MA 01921 &bull; (978) 887-6900
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="text-xs font-bold text-blue-900 hover:text-blue-700 underline"
                >
                  View Full Contact Page &rarr;
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
