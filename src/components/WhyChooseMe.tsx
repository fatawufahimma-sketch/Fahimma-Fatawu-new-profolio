import React from "react";
import { DollarSign, Sparkles, ShieldCheck, TrendingUp, CheckCircle } from "lucide-react";
import { WHY_CHOOSE_ME } from "../config/profile";

export const WhyChooseMe: React.FC = () => {
  const getReasonIcon = (iconName: string) => {
    switch (iconName) {
      case "DollarSign":
        return <DollarSign className="w-6 h-6 text-blue-600" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-blue-600" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-blue-600" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-blue-600" />;
      default:
        return <CheckCircle className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="why-choose-me" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-3">
            <span>Why Local Businesses Trust Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose Me
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            As a dedicated digital skills student, I combine enthusiasm, modern AI tools, and budget-friendly pricing to serve local shop owners.
          </p>
        </div>

        {/* Four Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_ME.map((reason) => (
            <div
              key={reason.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {React.cloneElement(getReasonIcon(reason.iconName), {
                    className: "w-6 h-6 text-blue-600 group-hover:text-white transition-colors"
                  })}
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {reason.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {reason.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-blue-600 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Guaranteed Commitment</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
