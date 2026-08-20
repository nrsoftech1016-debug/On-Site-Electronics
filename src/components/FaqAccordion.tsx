import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { FaqItem } from '../types';
import { FAQ_DATA } from '../data/siteData';

interface FaqAccordionProps {
  categoryFilter?: string;
  showSearch?: boolean;
  limit?: number;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ 
  categoryFilter,
  showSearch = false,
  limit
}) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchTerm, setSearchTerm] = useState('');

  let filteredFaqs = FAQ_DATA.filter((faq) => {
    if (categoryFilter && categoryFilter !== 'all') {
      if (faq.category !== categoryFilter) return false;
    }
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (limit && limit > 0) {
    filteredFaqs = filteredFaqs.slice(0, limit);
  }

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full space-y-4">
      {showSearch && (
        <div className="relative mb-6">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions (e.g., repair, laptops, Dell, viruses)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 bg-white shadow-xs"
          />
        </div>
      )}

      {filteredFaqs.length === 0 ? (
        <div className="p-8 text-center bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-sm">
          No matching questions found. Feel free to call us at <strong className="text-slate-800">(978) 887-6900</strong> for direct answers.
        </div>
      ) : (
        filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white rounded-xl border border-slate-200 transition-all duration-200 overflow-hidden shadow-xs"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-base sm:text-lg text-slate-900 hover:text-blue-900 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span>{faq.question}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-900' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 animate-in fade-in-50 duration-150 pl-12">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
