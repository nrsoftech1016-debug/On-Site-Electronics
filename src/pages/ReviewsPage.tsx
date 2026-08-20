import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  CheckCircle, 
  MapPin, 
  HeartHandshake, 
  Phone, 
  ArrowRight,
  Sparkles,
  Plus
} from 'lucide-react';
import { PageRoute, ReviewItem } from '../types';
import { REVIEWS_DATA, COMPANY_INFO } from '../data/siteData';
import { Breadcrumb } from '../components/Breadcrumb';
import { TestimonialCard } from '../components/TestimonialCard';
import { CtaSection } from '../components/CtaSection';

interface ReviewsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate }) => {
  const [filterType, setFilterType] = useState<'All' | 'Residential' | 'Business'>('All');
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    location: 'Boxford, MA',
    rating: 5,
    serviceType: 'Computer Repair',
    content: '',
    clientType: 'Residential' as 'Residential' | 'Business'
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const filteredReviews = reviewsList.filter((r) => {
    if (filterType === 'All') return true;
    return r.clientType === filterType;
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.content) return;

    const item: ReviewItem = {
      id: `rev-user-${Date.now()}`,
      author: newReview.author,
      location: newReview.location || 'North Shore, MA',
      date: 'Just Now',
      rating: newReview.rating,
      serviceType: newReview.serviceType,
      content: newReview.content,
      clientType: newReview.clientType,
      verified: true
    };

    setReviewsList([item, ...reviewsList]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setShowSubmitModal(false);
      setSubmitSuccess(false);
      setNewReview({
        author: '',
        location: 'Boxford, MA',
        rating: 5,
        serviceType: 'Computer Repair',
        content: '',
        clientType: 'Residential'
      });
    }, 1500);
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: 'Customer Reviews' }]}
              onNavigate={onNavigate}
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 mt-2">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>Verified Client Experiences</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              Customer Reviews & Feedback
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Read authentic feedback from homeowners, remote professionals, and businesses throughout Boxford, Topsfield, Georgetown, and surrounding communities.
            </p>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowSubmitModal(true)}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Share Your Experience</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white text-sm">5.0 Star Rating</span>
                <span className="text-slate-400">&bull; 40+ Years in Business</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Reviews Directory */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilterType('All')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filterType === 'All'
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                All Reviews ({reviewsList.length})
              </button>
              <button
                onClick={() => setFilterType('Residential')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filterType === 'Residential'
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                Residential
              </button>
              <button
                onClick={() => setFilterType('Business')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filterType === 'Business'
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                Business IT
              </button>
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Showing {filteredReviews.length} verified reviews
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredReviews.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>

        </div>
      </section>

      {/* Review Submission Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 relative">
            <h3 className="text-xl font-bold font-heading text-slate-900 mb-1">
              Leave a Review for On-Site Electronics
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              We appreciate your feedback and thank you for trusting OSE.
            </p>

            {submitSuccess ? (
              <div className="p-6 text-center text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle className="w-10 h-10 mx-auto mb-2 text-emerald-600" />
                <div className="font-bold text-base">Thank you for your review!</div>
                <div className="text-xs text-emerald-600 mt-1">Your feedback has been added.</div>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      placeholder="e.g. Robert M."
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-blue-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Town / Location</label>
                    <input
                      type="text"
                      value={newReview.location}
                      onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                      placeholder="Boxford, MA"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:border-blue-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Client Type</label>
                    <select
                      value={newReview.clientType}
                      onChange={(e) => setNewReview({ ...newReview, clientType: e.target.value as 'Residential' | 'Business' })}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Business">Business</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Service Type</label>
                    <input
                      type="text"
                      value={newReview.serviceType}
                      onChange={(e) => setNewReview({ ...newReview, serviceType: e.target.value })}
                      placeholder="e.g. Computer Repair"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review</label>
                  <textarea
                    rows={3}
                    required
                    value={newReview.content}
                    onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                    placeholder="Describe your experience with Dave / OSE..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CTA */}
      <CtaSection
        onNavigate={onNavigate}
        title="Have a Technology Problem? Let’s Solve It."
        subtitle="Call On-Site Electronics at (978) 887-6900 or request assistance online."
        primaryCtaText="Get IT Help"
      />
    </div>
  );
};
