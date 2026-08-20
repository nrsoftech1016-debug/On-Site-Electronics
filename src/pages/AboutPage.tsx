import React from 'react';
import { 
  Clock, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  HeartHandshake, 
  Users, 
  MapPin, 
  Phone, 
  ArrowRight,
  Briefcase,
  History,
  Sparkles
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO, CORPORATE_EXPERIENCE, TIMELINE_DATA, WHY_CHOOSE_OSE } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Timeline } from '../components/Timeline';
import { CtaSection } from '../components/CtaSection';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'About Us' }]}
              onNavigate={onNavigate}
            />
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4 mt-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Est. 1985 &bull; Four Decades of Service</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Technology Has Changed. <br />
              <span className="text-blue-400">Our Commitment Hasn't.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              For over 40 years, On-Site Electronics has provided dependable technology guidance, hardware diagnostics, IT support, and personalized service for homeowners and businesses in Boxford, MA and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* 1. The Company Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed text-base">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
                <History className="w-3.5 h-3.5 text-blue-600" />
                <span>Our Heritage</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
                From the Early Personal Computer Era to Modern IT
              </h2>

              <p>
                On-Site Electronics began in <strong>1985</strong>, during the infancy of the modern technology industry. When desktop personal computing first entered homes and small offices, technical support required genuine mechanical and electronic problem-solving.
              </p>

              <p>
                Over the years, OSE expanded from helping consumers with their early computer and hardware problems into supporting residential customers, small and medium-sized businesses, corporate organizations, and government environments.
              </p>

              <p>
                Throughout four decades of operating system shifts, hardware miniaturization, network revolutions, and cybersecurity evolution, our foundational mission has stayed consistent: <em>deliver honest, practical, high-integrity technology solutions without confusing technical jargon</em>.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-800">
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Continuous Operation Since 1985</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span>Serving Boxford & Surrounding MA</span>
                </div>
              </div>
            </div>

            {/* Visual Card / Stats */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-7 sm:p-8 space-y-6 shadow-xs">
                <h3 className="text-lg font-heading font-bold text-slate-950 border-b border-slate-200 pb-3">
                  At a Glance
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <span className="text-2xl sm:text-3xl font-black font-heading text-blue-900 block">
                      1985
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Founded in Massachusetts
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <span className="text-2xl sm:text-3xl font-black font-heading text-blue-900 block">
                      40+
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Years of IT Experience
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-200 pt-4">
                  <div className="flex items-center gap-2 font-medium text-slate-800">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>37 Georgetown Rd, Boxford, MA 01921</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium text-slate-800">
                    <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>(978) 887-6900</span>
                  </div>
                  <p className="text-slate-500 pt-1">
                    Supporting residential computers, business workstations, and municipal systems.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Organizational Experience (Carefully worded as requested) */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Enterprise & Public Sector Reach</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
              Experience With Demanding Technical Environments
            </h2>
            <p className="text-slate-600 text-base mt-3 leading-relaxed">
              In addition to serving countless local families and small businesses, On-Site Electronics has experience supporting environments ranging from local enterprises to major corporate organizations and government bodies.
            </p>
          </div>

          {/* Experience Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CORPORATE_EXPERIENCE.map((org, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-xl border border-slate-200 p-5 text-center flex flex-col justify-center items-center shadow-xs"
              >
                <div className="font-heading font-extrabold text-slate-900 text-base mb-1">
                  {org.name}
                </div>
                <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                  {org.category}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 flex items-start gap-3 max-w-3xl">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              <strong>Note on Experience:</strong> Public company information identifies experience working with and supporting systems for organizations such as Nike, Converse, Lowe's, Home Depot, Philips Healthcare, as well as local, state, and federal government entities.
            </span>
          </div>
        </div>
      </section>

      {/* 3. People & Personal Service Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-8 sm:p-10 shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/70 border border-blue-700 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  <span>Personal Approach</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                  Technology Support From People Who Know Their Customers
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  At On-Site Electronics, you are not routed through an anonymous overseas call center or automated ticketing maze. Customers work directly with experienced technical professionals who know them by name.
                </p>

                <div className="space-y-3 pt-2 text-sm text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Led with hands-on dedication by Dave Zolla</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Patient, understandable explanations for every repair</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Multi-decade customer relationships built on trust</span>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Dave / OSE: (978) 887-6900</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
                <span>Our Principles</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950 tracking-tight">
                How We Stand Out
              </h2>

              <div className="space-y-4 text-slate-700 text-sm">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <h4 className="font-bold text-slate-900 mb-1">Decades of Real Technical Knowledge</h4>
                  <p className="text-slate-600">
                    We understand hardware at the board and component level, operating systems from MS-DOS to modern Windows 11 and macOS, and local networking fundamentals.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <h4 className="font-bold text-slate-900 mb-1">Practical Recommendations Over Upselling</h4>
                  <p className="text-slate-600">
                    If upgrading an existing computer with an SSD or more RAM will give you another 3-4 years of fast performance, we will recommend that instead of a new $1,500 purchase.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <h4 className="font-bold text-slate-900 mb-1">Respect for Your Data & Privacy</h4>
                  <p className="text-slate-600">
                    Your personal files, business data, photos, and emails are handled with absolute confidentiality and care during every diagnostic and repair.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Complete History Timeline */}
      <Timeline />

      {/* 5. CTA Section */}
      <CtaSection
        onNavigate={onNavigate}
        title="Ready to Work With a Trusted Local IT Partner?"
        subtitle="Contact On-Site Electronics at (978) 887-6900 or submit an online request. Located at 37 Georgetown Rd, Boxford, MA."
        primaryCtaText="Contact OSE Today"
      />
    </div>
  );
};
