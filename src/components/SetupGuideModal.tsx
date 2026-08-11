import React, { useState } from "react";
import { X, UserCheck, Image, Mail, Play, Globe, CheckCircle2, ChevronRight, Copy, Check } from "lucide-react";

interface SetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SetupGuideModal: React.FC<SetupGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<"profile" | "media" | "email" | "testing" | "hosting" | "updates">("profile");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 max-h-[92vh] flex flex-col my-auto relative overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-400">Owner Setup & Deployment Guide</div>
            <h3 className="text-xl font-extrabold text-white">How To Customize, Test & Publish Your Website</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="px-6 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-1 overflow-x-auto text-xs font-semibold scrollbar-none">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "profile" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>1. Personal Information</span>
          </button>

          <button
            onClick={() => setActiveTab("media")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "media" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Image className="w-4 h-4" />
            <span>2. Add Real Samples</span>
          </button>

          <button
            onClick={() => setActiveTab("email")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "email" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>3. Connect Email Form</span>
          </button>

          <button
            onClick={() => setActiveTab("testing")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "testing" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>4. Test Contact Form</span>
          </button>

          <button
            onClick={() => setActiveTab("hosting")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "hosting" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>5. Free Hosting</span>
          </button>

          <button
            onClick={() => setActiveTab("updates")}
            className={`px-3.5 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "updates" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Play className="w-4 h-4" />
            <span>6. Future Updates</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 max-h-[calc(92vh-150px)] text-slate-800 text-sm">
          
          {/* TAB 1: Personal Information */}
          {activeTab === "profile" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <UserCheck className="w-5 h-5 text-blue-600" />
                <span>Replacing Your Personal Information Placeholders</span>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed">
                All personal details (your name, business name, email address, phone number, WhatsApp link, and profile photo) are managed in one single configuration file:
              </p>

              <div className="p-3 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs flex items-center justify-between">
                <span>/src/config/profile.ts</span>
                <button
                  onClick={() => handleCopy("/src/config/profile.ts", "path")}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedText === "path" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-3">
                <h4 className="font-bold text-blue-900 text-xs uppercase tracking-wider">Exact Placeholders To Replace:</h4>
                <ul className="space-y-2 text-xs text-blue-950">
                  <li className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-blue-200 font-bold">[YOUR NAME]</span>
                    <span>Replace with your full name (e.g. "Kwame Mensah")</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-blue-200 font-bold">[YOUR BUSINESS NAME]</span>
                    <span>Replace with your brand name (e.g. "KM Digital Services")</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-blue-200 font-bold">[YOUR EMAIL]</span>
                    <span>Replace with your business email address</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-blue-200 font-bold">[YOUR PHONE NUMBER]</span>
                    <span>Replace with your phone number (e.g. "+233 24 123 4567")</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-blue-200 font-bold">[YOUR WHATSAPP NUMBER]</span>
                    <span>Replace with your digits without '+' (e.g. "233241234567")</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: Media & Samples */}
          {activeTab === "media" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <Image className="w-5 h-5 text-blue-600" />
                <span>Adding Your Real Flyers, Videos & Website Samples</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Follow these simple steps to replace the sample project assets with your actual client or practice work:
              </p>

              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="font-bold text-slate-900">Step 1: Save Images & Videos in `/src/assets/images/`</div>
                  <p className="text-slate-600">
                    Place your flyer JPG/PNG files and profile photo into the <code className="bg-slate-200 px-1 py-0.5 rounded">/src/assets/images/</code> folder.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="font-bold text-slate-900">Step 2: Import & Update in `PORTFOLIO_ITEMS`</div>
                  <p className="text-slate-600">
                    Open <code className="bg-slate-200 px-1 py-0.5 rounded">/src/config/profile.ts</code>, import your image file, and assign it to the corresponding item in the <code className="bg-slate-200 px-1 py-0.5 rounded">PORTFOLIO_ITEMS</code> array.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                  <div className="font-bold text-slate-900">Step 3: Add Video Samples</div>
                  <p className="text-slate-600">
                    For promotional videos, upload your MP4 file to a CDN / Vimeo / YouTube / Google Drive or place the file directly in the public folder and update the <code className="bg-slate-200 px-1 py-0.5 rounded">videoUrl</code> property!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Connect Email */}
          {activeTab === "email" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <span>Connecting Contact Form To Your Email Inbox</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Your portfolio includes a working backend API at <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold text-blue-600">/api/contact</code>. It automatically saves every message to your portfolio Inbox.
              </p>

              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                  <div className="font-bold text-amber-900">Option A: Formspree (Easiest - 2 Minutes Setup, Free)</div>
                  <p className="text-amber-950">
                    1. Go to <strong>formspree.io</strong> and create a free account.
                    <br />
                    2. Create a new form and copy your Form ID (e.g. <code className="bg-white px-1.5 py-0.5 rounded font-mono">f/xzy1234</code>).
                    <br />
                    3. Update your contact form target or environment variable <code className="bg-white px-1.5 py-0.5 rounded font-mono">FORMSPREE_ENDPOINT</code>!
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
                  <div className="font-bold text-blue-900">Option B: SMTP / Resend Email Service</div>
                  <p className="text-blue-950">
                    Set environment variable <code className="bg-white px-1.5 py-0.5 rounded font-mono">NOTIFICATION_EMAIL="your.email@gmail.com"</code> in your host configuration (Vercel, Netlify, or Render), and the backend will route notifications directly!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Testing Form */}
          {activeTab === "testing" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                <span>Testing Your Contact Form</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Scroll to the bottom <strong>Contact Me</strong> section on your portfolio page.</span>
                </div>
                <div className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Fill in a test message (Name, Email, Business Name, Service, Message) and click <strong>Send Message</strong>.</span>
                </div>
                <div className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>You will see an instant success confirmation banner on the form.</span>
                </div>
                <div className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Click <strong>"Messages Inbox"</strong> in the top navigation bar to verify your test message is recorded in real time!</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Free Hosting */}
          {activeTab === "hosting" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <Globe className="w-5 h-5 text-blue-600" />
                <span>Free Hosting Options for Beginners</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="font-bold text-slate-900 text-sm">1. Vercel (Recommended)</div>
                  <p className="text-slate-600">
                    Connect your GitHub repository to Vercel. Free SSL certificate, fast global CDN, and automatic builds.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="font-bold text-slate-900 text-sm">2. Netlify</div>
                  <p className="text-slate-600">
                    Drag and drop your <code className="bg-slate-200 px-1 py-0.5 rounded">dist</code> folder or connect GitHub for automatic continuous deployment.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="font-bold text-slate-900 text-sm">3. Render</div>
                  <p className="text-slate-600">
                    Supports Node.js full-stack servers and static web services with zero monthly fee on free tier.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Future Updates */}
          {activeTab === "updates" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900 border-b pb-2">
                <Play className="w-5 h-5 text-blue-600" />
                <span>Updating Your Portfolio Over Time</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                As you complete actual projects for local Ghanaian clients:
              </p>

              <div className="space-y-2 text-xs text-slate-700">
                <p>1. Add new items to <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">PORTFOLIO_ITEMS</code> in <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">/src/config/profile.ts</code>.</p>
                <p>2. For actual client projects, set <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">isSample: false</code> and update <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">categoryLabel: "Client Project"</code>.</p>
                <p>3. Push code updates to GitHub or re-deploy to Vercel/Netlify for immediate live updates!</p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Open this guide anytime via the "Owner Setup Guide" button in the top menu.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer"
          >
            Got It! Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
