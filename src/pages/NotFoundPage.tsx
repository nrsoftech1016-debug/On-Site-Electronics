import React from 'react';
import { Home, Phone, ArrowLeft, Wrench } from 'lucide-react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/siteData';

interface NotFoundPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full min-h-[65vh] flex items-center justify-center py-16 px-4 bg-slate-50">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mx-auto border border-blue-100 font-extrabold text-2xl">
          404
        </div>

        <h1 className="text-2xl font-bold font-heading text-slate-900">
          Page Not Found
        </h1>

        <p className="text-slate-600 text-sm leading-relaxed">
          The page you are looking for might have been moved or does not exist. Let's get you back to the right place.
        </p>

        <div className="flex flex-col gap-2.5 pt-2">
          <button
            onClick={() => onNavigate('/')}
            className="w-full py-3 px-4 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </button>

          <button
            onClick={() => onNavigate('/services')}
            className="w-full py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors"
          >
            View All Services
          </button>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="w-full py-2.5 px-4 text-xs font-semibold text-blue-900 hover:underline flex items-center justify-center gap-1.5 pt-2"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call OSE: (978) 887-6900</span>
          </a>
        </div>
      </div>
    </div>
  );
};
