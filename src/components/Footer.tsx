import React from "react";
import { ArrowUp, Mail, Phone, MapPin, Sparkles } from "lucide-react";
import { USER_PROFILE, SERVICES_LIST } from "../config/profile";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand & Intro Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-md">
                DS
              </div>
              <div>
                <div className="font-bold text-white text-base leading-tight">
                  {USER_PROFILE.name}
                </div>
                <div className="text-xs text-blue-400 font-medium">
                  {USER_PROFILE.businessName}
                </div>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm font-normal">
              Digital skills student offering affordable flyer design, promotional videos, and simple business websites to local businesses in Ghana.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-semibold text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ghanaian Small Business Digital Partner</span>
              </span>
            </div>
          </div>

          {/* Core Services Column */}
          <div className="space-y-3">
            <div className="text-white font-bold text-sm tracking-wide uppercase">My Services</div>
            <ul className="space-y-2">
              {SERVICES_LIST.map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <div className="text-white font-bold text-sm tracking-wide uppercase">Quick Links</div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("home")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  About Me
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("portfolio")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  Portfolio / Samples
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("why-choose-me")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  Why Choose Me
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("how-it-works")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="hover:text-blue-400 transition-colors cursor-pointer">
                  Contact Me
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <div className="text-white font-bold text-sm tracking-wide uppercase">Contact Info</div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300 font-medium">{USER_PROFILE.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-300 font-medium">{USER_PROFILE.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="text-slate-300 font-medium">{USER_PROFILE.location}</span>
              </li>
            </ul>

            {/* Social Media Placeholders */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase mb-2">Social Channels</div>
              <div className="flex items-center gap-2">
                <a
                  href={USER_PROFILE.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 flex items-center justify-center transition-colors"
                  title="WhatsApp"
                >
                  WA
                </a>
                <a
                  href={USER_PROFILE.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-pink-500 text-slate-300 hover:text-pink-400 flex items-center justify-center transition-colors"
                  title="Instagram"
                >
                  IG
                </a>
                <a
                  href={USER_PROFILE.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-300 hover:text-blue-400 flex items-center justify-center transition-colors"
                  title="Facebook"
                >
                  FB
                </a>
                <a
                  href={USER_PROFILE.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-purple-500 text-slate-300 hover:text-purple-400 flex items-center justify-center transition-colors"
                  title="TikTok"
                >
                  TK
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Back to Top */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-500 text-[11px]">
            &copy; {new Date().getFullYear()} {USER_PROFILE.name} ({USER_PROFILE.businessName}). Digital Services Portfolio.
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          </button>
        </div>

      </div>
    </footer>
  );
};
