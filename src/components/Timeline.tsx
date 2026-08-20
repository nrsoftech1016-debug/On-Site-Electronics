import React from 'react';
import { TIMELINE_DATA } from '../data/siteData';
import { Clock, ShieldCheck, Sparkles, CheckCircle } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>Serving Customers Since 1985</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight">
            Over Four Decades of Technology Experience
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-3">
            From the early era of microcomputing to modern cloud environments, On-Site Electronics has provided steady, dependable technical guidance.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {TIMELINE_DATA.map((item, idx) => (
            <div 
              key={item.year}
              className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-6 relative flex flex-col justify-between hover:border-blue-500/60 hover:bg-slate-800 transition-all duration-200"
            >
              {/* Year & Milestone Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl sm:text-3xl font-heading font-black text-blue-400 tracking-tight">
                    {item.year}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-blue-900/50 text-blue-300 border border-blue-700/40">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>Verified track record</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Stat Bar */}
        <div className="mt-12 p-6 rounded-xl bg-gradient-to-r from-blue-950/60 via-slate-800/80 to-blue-950/60 border border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-900/60 border border-blue-700/50 flex items-center justify-center text-blue-300 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-bold text-sm sm:text-base">
                Decades of continuous hands-on hardware & software expertise.
              </div>
              <div className="text-slate-400 text-xs">
                Rooted in Boxford, MA &bull; Supporting residential, commercial & institutional clients.
              </div>
            </div>
          </div>

          <div className="text-xs font-semibold text-blue-300 bg-blue-900/40 px-3 py-1.5 rounded-lg border border-blue-800">
            Est. 1985 &bull; 40+ Years
          </div>
        </div>
      </div>
    </section>
  );
};
