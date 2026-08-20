import React from 'react';
import { Award, Users, Wrench, ShoppingBag, HeartHandshake } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Award,
      title: '40+ Years Experience',
      sub: 'Serving customers since 1985'
    },
    {
      icon: Users,
      title: 'Residential & Business',
      sub: 'Support for homes & offices'
    },
    {
      icon: Wrench,
      title: 'Repair & Troubleshooting',
      sub: 'Laptops, desktops & hardware'
    },
    {
      icon: ShoppingBag,
      title: 'Technology Sales',
      sub: 'Dell & Apple guidance'
    },
    {
      icon: HeartHandshake,
      title: 'Personalized Service',
      sub: 'Practical solutions, no jargon'
    }
  ];

  return (
    <div className="w-full bg-white border-y border-slate-200/90 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className={`flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors ${
                  idx > 0 ? 'lg:pl-5' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-md bg-[#0F172A] flex items-center justify-center text-blue-400 shrink-0 shadow-xs border border-slate-800">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
