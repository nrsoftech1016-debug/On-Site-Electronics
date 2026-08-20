import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Navigation, 
  Mail, 
  ShieldCheck, 
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { FaqAccordion } from '../components/FaqAccordion';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Contact OSE' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <Phone className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Let's Get Your Technology Working Again
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Reach out by phone or submit your request below. We are located in Boxford, MA and ready to assist with your residential or business technology needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Body */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Direct Info, Location & Map */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Primary Business Details Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold text-lg">
                    OSE
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-slate-950 text-lg">
                      {COMPANY_INFO.name}
                    </h3>
                    <span className="text-xs text-blue-800 font-semibold">
                      Serving Customers Since 1985
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold">Address</strong>
                      <span>{COMPANY_INFO.fullAddress}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold">Direct Telephone</strong>
                      <a 
                        href={`tel:${COMPANY_INFO.phoneRaw}`}
                        className="text-base font-bold text-blue-900 hover:text-blue-700 transition-colors"
                      >
                        (978) 887-6900
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-900 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-semibold">Service Availability</strong>
                      <span className="text-slate-600 text-xs">
                        Call for bench diagnostic drop-offs, on-site appointments, and emergency IT troubleshooting.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://maps.google.com/?q=37+Georgetown+Rd,+Boxford,+MA+01921"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
                    id="contact-get-directions-btn"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions to OSE</span>
                  </a>
                </div>
              </div>

              {/* Interactive Google Map Card */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 text-blue-300">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Boxford Location</span>
                  </div>
                  <span className="text-[11px] text-slate-400">37 Georgetown Rd</span>
                </div>
                
                <div className="h-64 sm:h-72 w-full bg-slate-200 relative">
                  <iframe
                    title="On-Site Electronics Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2936.853315805561!2d-70.99977592398867!3d42.66444897116631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e31a89c748c187%3A0xb2b64d60c41031d2!2s37%20Georgetown%20Rd%2C%20Boxford%2C%20MA%2001921!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>

              {/* Service Areas Box */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 text-xs text-slate-600 space-y-2">
                <div className="font-bold text-slate-900 text-sm">
                  Communities Served Locally:
                </div>
                <p>
                  Boxford, Topsfield, Georgetown, North Andover, Andover, Middleton, Groveland, Rowley, Haverhill, Ipswich, and the broader North Shore & Merrimack Valley.
                </p>
              </div>

            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Common Questions Before Visiting
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Need quick answers? Call us directly at (978) 887-6900.
            </p>
          </div>

          <FaqAccordion showSearch={false} limit={5} />
        </div>
      </section>
    </div>
  );
};
