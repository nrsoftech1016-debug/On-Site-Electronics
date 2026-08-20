import React from 'react';
import { 
  Wrench, 
  Headphones, 
  ShieldAlert, 
  Cpu, 
  ShoppingBag, 
  Building2, 
  HardDrive, 
  Wifi, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { ServiceItem, PageRoute } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  onNavigate: (route: PageRoute) => void;
  compact?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ 
  service, 
  onNavigate,
  compact = false 
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return Wrench;
      case 'Headphones': return Headphones;
      case 'ShieldAlert': return ShieldAlert;
      case 'Cpu': return Cpu;
      case 'ShoppingBag': return ShoppingBag;
      case 'Building2': return Building2;
      case 'HardDrive': return HardDrive;
      case 'Wifi': return Wifi;
      default: return Wrench;
    }
  };

  const IconComponent = getIcon(service.icon);

  return (
    <div 
      className={`group relative bg-white rounded-xl border border-slate-200/90 hover:border-slate-400/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
    >
      {service.popular && (
        <div className="absolute top-3.5 right-3.5 bg-blue-50 text-blue-900 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-blue-200/80">
          Popular
        </div>
      )}

      <div>
        {/* Icon & Title */}
        <div className="flex items-start gap-3.5 mb-4">
          <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-blue-400 border border-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-200">
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block mb-0.5">
              {service.category === 'core' ? 'Repair & Support' : service.category.toUpperCase()}
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-slate-950 group-hover:text-blue-900 transition-colors">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-5">
          {service.shortDescription}
        </p>

        {/* Feature bullets */}
        {!compact && (
          <ul className="space-y-2 mb-6 border-t border-slate-100 pt-4">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action CTA */}
      <div className="pt-3 border-t border-slate-100 mt-auto">
        <button
          onClick={() => onNavigate(service.slug as PageRoute)}
          className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-700 py-1 transition-colors group-hover:translate-x-0.5 duration-150"
        >
          <span>{service.ctaText}</span>
          <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
