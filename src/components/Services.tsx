import React from "react";
import { Image, Video, Globe, ArrowRight, Check } from "lucide-react";
import { SERVICES_LIST } from "../config/profile";
import { ServiceItem } from "../types";

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getServiceIcon = (iconName: ServiceItem["iconName"]) => {
    switch (iconName) {
      case "Flyer":
        return <Image className="w-8 h-8 text-blue-600" />;
      case "Video":
        return <Video className="w-8 h-8 text-blue-600" />;
      case "Globe":
        return <Globe className="w-8 h-8 text-blue-600" />;
      default:
        return <Image className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-3">
            <span>Focused Core Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            My Three Services
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Tailored, affordable digital services crafted specifically to help small local businesses in Ghana attract clients and look great online.
          </p>
        </div>

        {/* Exactly Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Icon */}
                <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {React.cloneElement(getServiceIcon(service.iconName), {
                    className: "w-8 h-8 text-blue-600 group-hover:text-white transition-colors"
                  })}
                </div>

                {/* Service Name */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                  {service.shortDesc}
                </p>

                {/* Features List */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    What You Get:
                  </div>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Recommended For */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 mb-6">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block mb-0.5">Recommended For:</span>
                  <span className="text-xs font-medium text-slate-800">{service.recommendedFor}</span>
                </div>
              </div>

              {/* Action CTA Button */}
              <button
                onClick={() => onSelectService(service.title)}
                className="w-full py-3.5 px-4 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-2xl border border-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs group-hover:shadow-md"
              >
                <span>{service.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-blue-600 text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-lg font-bold">Have a custom business need?</div>
            <div className="text-xs text-blue-100">
              I keep my services simple and focused to ensure high quality and quick delivery for local Ghanaian businesses.
            </div>
          </div>
          <button
            onClick={() => onSelectService("General Inquiry")}
            className="px-5 py-2.5 bg-white text-blue-900 font-bold rounded-xl text-xs hover:bg-blue-50 transition-colors shrink-0 cursor-pointer"
          >
            Ask Me Questions
          </button>
        </div>

      </div>
    </section>
  );
};
