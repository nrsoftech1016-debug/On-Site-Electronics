import React from 'react';
import { Star, CheckCircle, Quote, MapPin } from 'lucide-react';
import { ReviewItem } from '../types';

interface TestimonialCardProps {
  review: ReviewItem;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ review }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between relative group">
      <div>
        {/* Rating Stars & Client Type */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1 text-amber-500">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
            {review.clientType}
          </span>
        </div>

        {/* Service Type Tag */}
        <div className="text-xs font-bold text-blue-900 mb-2.5">
          {review.serviceType}
        </div>

        {/* Quote Content */}
        <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
          "{review.content}"
        </p>
      </div>

      {/* Author & Verification Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div>
          <div className="font-bold text-slate-900 text-sm">
            {review.author}
          </div>
          <div className="flex items-center gap-1 text-slate-500 mt-0.5">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{review.location}</span>
          </div>
        </div>

        {review.verified && (
          <div className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200/60">
            <CheckCircle className="w-3 h-3 text-emerald-600" />
            <span>Verified</span>
          </div>
        )}
      </div>
    </div>
  );
};
