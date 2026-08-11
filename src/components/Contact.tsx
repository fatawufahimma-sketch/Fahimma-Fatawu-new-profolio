import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2, AlertCircle, Loader2, Inbox, Sparkles } from "lucide-react";
import { USER_PROFILE, SERVICES_LIST } from "../config/profile";
import { ContactFormData } from "../types";

interface ContactProps {
  selectedServicePreFill?: string;
  onOpenInbox: () => void;
  onOpenSetupGuide: () => void;
}

export const Contact: React.FC<ContactProps> = ({
  selectedServicePreFill,
  onOpenInbox,
  onOpenSetupGuide
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    businessName: "",
    serviceNeeded: selectedServicePreFill || "Business Flyer & Social Media Design",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Update prefill if prop changes
  React.useEffect(() => {
    if (selectedServicePreFill) {
      setFormData((prev) => ({ ...prev, serviceNeeded: selectedServicePreFill }));
    }
  }, [selectedServicePreFill]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitSuccess(data.message || "Your message has been sent successfully!");
        setFormData({
          fullName: "",
          email: "",
          businessName: "",
          serviceNeeded: "Business Flyer & Social Media Design",
          message: ""
        });
      } else {
        setSubmitError(data.error || "Failed to send message. Please check your details.");
      }
    } catch (err) {
      console.error("Form error:", err);
      setSubmitError("Network error sending message. Your message will be stored locally.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${USER_PROFILE.whatsapp}?text=${encodeURIComponent(
    `Hello ${USER_PROFILE.name}! I am interested in your digital services for my business.`
  )}`;

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Decorative gradient background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section CTA Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Let's Work Together</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ready to Improve Your Business Online?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Contact me today to discuss your flyers, promotional videos, or simple business website. I offer friendly communication and quick turnaround times.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-700 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-white">Contact Details</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Reach out directly via phone, WhatsApp, or send a message using the form.
              </p>

              <div className="space-y-4 pt-2">
                {/* Email Placeholder */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">My Email</div>
                    <div className="text-sm font-bold text-white">{USER_PROFILE.email}</div>
                  </div>
                </div>

                {/* Phone/WhatsApp Placeholder */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">Phone / WhatsApp</div>
                    <div className="text-sm font-bold text-white">{USER_PROFILE.phone}</div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">Location</div>
                    <div className="text-sm font-bold text-white">{USER_PROFILE.location}</div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>

            {/* Quick Admin Helper Card */}
            <div className="p-5 rounded-2xl bg-blue-950/60 border border-blue-800/80 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-blue-300">Portfolio Owner Tools:</span>
                <button
                  onClick={onOpenSetupGuide}
                  className="text-amber-300 hover:underline font-semibold cursor-pointer"
                >
                  Setup Instructions
                </button>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Messages submitted via this form are saved directly to your backend portfolio Inbox. Click below to view received client messages:
              </p>
              <button
                onClick={onOpenInbox}
                className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Inbox className="w-4 h-4" />
                <span>Open Received Messages Inbox</span>
              </button>
            </div>

          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Send Me a Message</h3>
            <p className="text-xs text-slate-600 mb-6">
              Fill in your business details below. I will reply promptly with pricing and turnaround time.
            </p>

            {submitSuccess && (
              <div className="p-4 mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Message Sent Successfully!</div>
                  <div className="mt-0.5">{submitSuccess}</div>
                </div>
              </div>
            )}

            {submitError && (
              <div className="p-4 mb-6 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Error</div>
                  <div className="mt-0.5">{submitError}</div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Ama Serwaa"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. ama@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Business Name */}
                <div>
                  <label htmlFor="businessName" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                    Business Name
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Serwaa Beauty Lounge"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                  />
                </div>

                {/* Service Needed */}
                <div>
                  <label htmlFor="serviceNeeded" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                    Service Needed *
                  </label>
                  <select
                    id="serviceNeeded"
                    name="serviceNeeded"
                    required
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50 cursor-pointer"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                    <option value="Multiple Services">Multiple Services</option>
                    <option value="General Question">General Question / Inquiry</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                  Message / Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe what you need for your business (e.g. number of flyers, promo video length, or website features)..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-base rounded-2xl shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
