import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle2, 
  Phone, 
  ShieldAlert, 
  Clock, 
  AlertCircle,
  HelpCircle,
  Laptop
} from 'lucide-react';
import { ContactFormData } from '../types';
import { COMPANY_INFO } from '../data/siteData';

interface ContactFormProps {
  initialService?: string;
  className?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ 
  initialService = 'Computer Repair',
  className = ''
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    serviceType: initialService,
    clientCategory: 'residential',
    message: '',
    preferredContact: 'phone'
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const serviceOptions = [
    'Computer Repair',
    'IT Support',
    'Virus / Malware',
    'Computer Upgrade',
    'New Computer',
    'Business IT',
    'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your name and a contact phone number.');
      return;
    }

    setStatus('submitting');
    
    // Simulate submission delay
    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: initialService,
      clientCategory: 'residential',
      message: '',
      preferredContact: 'phone'
    });
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className={`bg-white rounded-2xl border border-blue-200 p-8 sm:p-10 shadow-md text-center ${className}`}>
        <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">
          Request Received
        </h3>
        <p className="text-slate-600 text-base max-w-md mx-auto mb-6">
          Thank you, <strong className="text-slate-900">{formData.name}</strong>. On-Site Electronics has received your inquiry regarding <strong>{formData.serviceType}</strong>. We will review your details and contact you shortly.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-md mx-auto mb-6 text-left text-sm space-y-1.5 text-slate-700">
          <div className="font-semibold text-slate-900 border-b border-slate-200 pb-1 mb-2 flex items-center justify-between">
            <span>Summary of Request</span>
            <span className="text-xs uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">
              {formData.clientCategory}
            </span>
          </div>
          <div><span className="text-slate-500">Contact:</span> {formData.phone} {formData.email ? `• ${formData.email}` : ''}</div>
          <div><span className="text-slate-500">Category:</span> {formData.serviceType}</div>
          {formData.message && (
            <div className="text-xs text-slate-500 italic mt-2 pt-2 border-t border-slate-200">
              "{formData.message}"
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-900 text-white font-semibold text-sm hover:bg-blue-800 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now: (978) 887-6900</span>
          </a>
          <button
            onClick={handleReset}
            className="px-5 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium text-sm transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 lg:p-9 shadow-sm ${className}`}>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-950">
            Request Assistance
          </h3>
          <span className="text-xs font-semibold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
            Direct Technician Contact
          </span>
        </div>
        <p className="text-slate-600 text-sm">
          Fill out the details below or call us directly at{' '}
          <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-semibold text-blue-900 hover:underline">
            (978) 887-6900
          </a>.
        </p>
      </div>

      {status === 'error' && (
        <div className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Client Category Selector */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Are you inquiring for Residential or Business?
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, clientCategory: 'residential' })}
              className={`py-2.5 px-3 rounded-lg text-sm font-semibold border transition-all text-center ${
                formData.clientCategory === 'residential'
                  ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Residential (Home)
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, clientCategory: 'business' })}
              className={`py-2.5 px-3 rounded-lg text-sm font-semibold border transition-all text-center ${
                formData.clientCategory === 'business'
                  ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Business (Company)
            </button>
          </div>
        </div>

        {/* Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. John Smith"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 placeholder:text-slate-400 bg-white"
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(978) 555-0123"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 placeholder:text-slate-400 bg-white"
            />
          </div>
        </div>

        {/* Email & Service Dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 placeholder:text-slate-400 bg-white"
            />
          </div>

          <div>
            <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
              What can we help you with?
            </label>
            <select
              id="contact-service"
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 bg-white cursor-pointer"
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Briefly describe the issue or what you need
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="e.g. Laptop will not boot, slow performance, need Dell desktop advice, virus popups, etc."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm text-slate-900 placeholder:text-slate-400 bg-white resize-none"
          ></textarea>
        </div>

        {/* Submit button following microcopy rule "Send My Request" */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-3.5 px-6 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-base shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            id="submit-contact-request-btn"
          >
            {status === 'submitting' ? (
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 animate-spin" />
                Sending...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Send className="w-4 h-4" />
                <span>Send My Request</span>
              </span>
            )}
          </button>
        </div>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-500">
            Prefer direct contact? Call <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-semibold text-slate-800 hover:text-blue-900">(978) 887-6900</a> &bull; 37 Georgetown Rd, Boxford, MA
          </p>
        </div>
      </form>
    </div>
  );
};
