import React from 'react';
import { 
  Phone, 
  ArrowRight, 
  Wrench, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Home, 
  ShoppingBag,
  Laptop,
  Cpu,
  ShieldAlert,
  HardDrive,
  Users,
  ChevronRight
} from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO, SERVICES_DATA, WHY_CHOOSE_OSE, REVIEWS_DATA } from '../data/siteData';
import { TrustStrip } from '../components/TrustStrip';
import { ServiceCard } from '../components/ServiceCard';
import { Timeline } from '../components/Timeline';
import { TestimonialCard } from '../components/TestimonialCard';
import { LocalSeoArea } from '../components/LocalSeoArea';
import { CtaSection } from '../components/CtaSection';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-slate-800">
        {/* Subtle geometric grid background */}
        <div className="absolute inset-0 geo-grid-pattern-dark opacity-20 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-blue-400 text-xs font-mono uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Serving Customers Since 1985 &bull; 40+ Years</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12]">
                Technology Problems? <br />
                <span className="text-blue-400">We Make Them Simple.</span>
              </h1>

              {/* Supporting Text */}
              <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Reliable computer repair, IT support, technology sales and troubleshooting for homes and businesses throughout Boxford and the surrounding Massachusetts communities.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => onNavigate('/contact')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-md hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  id="hero-primary-get-help-btn"
                >
                  <span>Get IT Help</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-center gap-2.5"
                  id="hero-secondary-call-btn"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>Call OSE: (978) 887-6900</span>
                </a>
              </div>

              {/* Verified Trust Sub-points with geometric left accents */}
              <div className="pt-6 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2 justify-center lg:justify-start border-l border-slate-700 pl-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>40+ Years in Boxford</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start border-l border-slate-700 pl-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Honest Diagnostics</span>
                </div>
                <div className="flex items-center gap-2 justify-center lg:justify-start border-l border-slate-700 pl-3">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Dell & Apple Guidance</span>
                </div>
              </div>
            </div>

            {/* Right Visual Column - Professional Technician & Workstation */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Visual Frame */}
                <div className="relative rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900 group">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
                    alt="Professional technician inspecting computer hardware and electronic components"
                    className="w-full h-80 sm:h-96 object-cover object-center brightness-90 group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                  {/* Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-lg border border-slate-700 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-md bg-[#0F172A] border border-slate-700 flex items-center justify-center text-blue-400">
                          <Wrench className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">On-Site Electronics Inc.</div>
                          <div className="text-slate-400 text-[11px]">37 Georgetown Rd, Boxford, MA</div>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                        EST. 1985
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Geometric Badge */}
                <div className="absolute -bottom-4 -left-4 sm:-left-6 bg-white text-slate-900 p-3.5 rounded-lg shadow-xl border border-slate-200 hidden sm:flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#0F172A] text-white flex items-center justify-center font-black font-heading text-base">
                    40+
                  </div>
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Continuous Service</div>
                    <div className="text-xs font-bold text-slate-900">Homes & Local Businesses</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. Introduction Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Our Heritage & Philosophy</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-slate-950 tracking-tight">
                Technology Support Built Around You
              </h2>

              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                On-Site Electronics has been helping customers navigate technology since 1985.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                What began during the early years of the personal-computer industry has grown into a trusted technology service provider supporting residential customers, small and medium-sized businesses, corporate environments and government organizations.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                Whether your computer has stopped working, your technology needs an upgrade, you're dealing with a security problem, or your business needs dependable technical support, OSE provides practical solutions without unnecessary technical jargon.
              </p>

              <div className="pt-3">
                <button
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm shadow-xs transition-colors group cursor-pointer"
                  id="intro-learn-about-btn"
                >
                  <span>Learn About OSE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Side Visual Highlight */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-8 space-y-6">
                <h3 className="text-lg font-heading font-bold text-slate-900 border-b border-slate-200 pb-3">
                  The OSE Approach
                </h3>

                <div className="space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-md bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                      1
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-semibold">We Listen First</strong>
                      We take time to understand what actually went wrong rather than pushing a cookie-cutter fix.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-md bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                      2
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Plain-English Explanations</strong>
                      No confusing IT acronyms. You get clear options and honest cost-benefit analysis.
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-md bg-blue-100 text-blue-900 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">
                      3
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-semibold">Practical, Lasting Solutions</strong>
                      If an upgrade solves the problem, we do not force you into an expensive replacement.
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 font-medium flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>Direct phone line &bull; Speak directly to an experienced technician.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Services Overview (6 Attractive Service Cards) */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2.5">
              <span>How We Can Help</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-slate-950 tracking-tight">
              Technology Services for Every Situation
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Whether you are troubleshooting a personal laptop or managing business workstations, OSE provides end-to-end technical support.
            </p>
          </div>

          {/* 6 Grid Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 hover:text-blue-700 px-5 py-2.5 rounded-lg border border-blue-200 bg-white hover:bg-blue-50 transition-all shadow-xs"
            >
              <span>Explore All Technical Services & Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Why OSE Section (Feature Grid) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-2.5">
              <span>Our Distinct Advantage</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-slate-950 tracking-tight">
              Why Customers Choose On-Site Electronics
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              We combine the technical depth of an enterprise team with the attentiveness and integrity of a local partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {WHY_CHOOSE_OSE.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50/60 rounded-xl p-6 border border-slate-200/80 hover:border-blue-300 hover:bg-white transition-all duration-200 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-bold font-heading text-slate-950">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Timeline Section (40+ Years of History) */}
      <Timeline />

      {/* 7. Residential vs Business Support Split Preview */}
      <section className="py-16 sm:py-20 bg-slate-100/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Residential Card */}
            <div className="bg-white rounded-xl p-7 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-400 transition-colors">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-blue-400 border border-slate-800 flex items-center justify-center shrink-0">
                    <Home className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">RESIDENTIAL</span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-950">
                      Residential IT Support
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Computers and home technology can become frustrating quickly when something stops working. We provide patient, jargon-free support to get your laptops, desktops, Wi-Fi, and data back in order.
                </p>

                <ul className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-700 border-t border-slate-100 pt-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Laptop & desktop repairs, SSD speed tune-ups</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Virus, malware & popup removal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>New computer setup & safe data migration</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('/residential-it')}
                className="w-full py-3 px-4 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Get Help With Your Computer</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Business Card */}
            <div className="bg-white rounded-xl p-7 sm:p-8 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-400 transition-colors">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-blue-400 border border-slate-800 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">COMMERCIAL</span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-950">
                      Business IT Support
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Your technology should help your business operate—not become another problem to manage. OSE provides practical technology support for small and medium businesses, professional offices, and organizations.
                </p>

                <ul className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-700 border-t border-slate-100 pt-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Workstation maintenance & troubleshooting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Local network, backup & printer reliability</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Dell business workstations & purchasing guidance</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('/business-it')}
                className="w-full py-3 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Talk to OSE About Your Business</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Technology Sales Highlight Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 rounded-3xl text-white p-8 sm:p-12 overflow-hidden relative shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Technology Purchasing Guidance</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight">
                  The Right Technology Starts With the Right Advice
                </h2>

                <p className="text-slate-300 text-base leading-relaxed">
                  Buying a new computer should not mean guessing which specifications you need. OSE helps you choose technology based on how you actually plan to use it.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="bg-slate-800/80 border border-slate-700 px-4 py-2.5 rounded-xl">
                    <span className="font-bold text-white text-sm block">Dell Desktops & Laptops</span>
                    <span className="text-xs text-slate-400">Reliable business & home systems</span>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 px-4 py-2.5 rounded-xl">
                    <span className="font-bold text-white text-sm block">Apple Products</span>
                    <span className="text-xs text-slate-400">MacBook, Mac mini & iPad guidance</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => onNavigate('/technology-sales')}
                    className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors"
                  >
                    Explore Technology Sales
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-colors"
                  >
                    Call for Advice: (978) 887-6900
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl w-full max-w-sm space-y-4">
                  <h4 className="text-white font-heading font-bold text-base border-b border-slate-700 pb-2">
                    Why Buy Through OSE?
                  </h4>
                  <ul className="space-y-3 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>Custom configuration tailored to your actual workflow.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>Clean installation without preloaded trial bloatware.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>Safe data transfer from your old computer to your new one.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials Section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2.5">
              <span>Authentic Client Experiences</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-slate-950 tracking-tight">
              Trusted by Homeowners & Businesses
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Read what customers throughout Boxford and the North Shore have to say about working with On-Site Electronics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {REVIEWS_DATA.slice(0, 3).map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onNavigate('/reviews')}
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 hover:text-blue-700 underline"
            >
              <span>Read All Customer Reviews</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. Local Service Area & Map */}
      <LocalSeoArea onNavigate={onNavigate} />

      {/* 11. Final Call-to-Action */}
      <CtaSection
        onNavigate={onNavigate}
        title="Have a Technology Problem? Let’s Solve It."
        subtitle="Call On-Site Electronics at (978) 887-6900 or request assistance online. Decades of experience, personal attention, and reliable results."
        primaryCtaText="Get IT Help"
        showEmergencyNotice={true}
      />
    </div>
  );
};
