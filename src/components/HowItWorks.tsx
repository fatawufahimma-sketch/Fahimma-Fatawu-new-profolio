import React from "react";
import { MessageSquare, Code2, CheckCircle2, ArrowRight } from "lucide-react";
import { HOW_IT_WORKS } from "../config/profile";

export const HowItWorks: React.FC = () => {
  const getStepIcon = (stepNum: string) => {
    switch (stepNum) {
      case "1":
        return <MessageSquare className="w-6 h-6 text-blue-600" />;
      case "2":
        return <Code2 className="w-6 h-6 text-blue-600" />;
      case "3":
        return <CheckCircle2 className="w-6 h-6 text-blue-600" />;
      default:
        return <MessageSquare className="w-6 h-6 text-blue-600" />;
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
            <span>Simple 3-Step Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How It Works
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Getting your promotional flyer, video, or business website is simple, fast, and straightforward.
          </p>
        </div>

        {/* Three Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {HOW_IT_WORKS.map((step, index) => (
            <div
              key={step.stepNumber}
              className="bg-slate-50/80 rounded-3xl p-8 border border-slate-200/90 shadow-xs relative flex flex-col justify-between group hover:bg-blue-50/40 hover:border-blue-200 transition-all duration-300"
            >
              {/* Step Badge */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {React.cloneElement(getStepIcon(step.stepNumber), {
                      className: "w-7 h-7 text-blue-600 group-hover:text-white transition-colors"
                    })}
                  </div>
                  <span className="text-4xl font-black text-slate-200 group-hover:text-blue-200 transition-colors">
                    0{step.stepNumber}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {step.stepNumber}. {step.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                  {step.desc}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-slate-700 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span>{step.actionText}</span>
              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 text-sm transition-all cursor-pointer"
          >
            <span>Start Step 1: Contact Me Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
