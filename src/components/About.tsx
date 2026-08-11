import React from "react";
import { GraduationCap, Cpu, FileSpreadsheet, Sparkles, Target } from "lucide-react";
import { USER_PROFILE } from "../config/profile";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
            <GraduationCap className="w-4 h-4" />
            <span>Honest Background & Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            A dedicated digital skills student in Ghana committed to helping local businesses present themselves professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Profile Card & Intro */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-50 to-slate-50 p-8 rounded-3xl border border-slate-200/90 shadow-sm relative">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={USER_PROFILE.photoUrl}
                alt={USER_PROFILE.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900">{USER_PROFILE.name}</h3>
                <p className="text-xs font-semibold text-blue-600">{USER_PROFILE.businessName}</p>
                <div className="mt-1 text-xs text-slate-500 font-medium bg-white/80 px-2.5 py-1 rounded-md border border-slate-200 inline-block">
                  Digital Skills Student • Ghana
                </div>
              </div>
            </div>

            <p className="text-slate-700 text-sm leading-relaxed mb-6 font-normal">
              {USER_PROFILE.aboutIntro}
            </p>

            <div className="p-4 rounded-xl bg-white border border-blue-100 shadow-xs flex items-start gap-3">
              <Target className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">My Mission</h4>
                <p className="text-xs text-slate-600 mt-1">
                  To provide local shop owners, restaurants, beauty salons, and entrepreneurs with top-quality digital tools and marketing visuals without charging agency prices.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">
                Skills & Technologies Learned
              </h3>
              <p className="text-sm text-slate-600">
                I continuously train in fundamental computer operations, office productivity, and modern artificial intelligence tools to deliver high-quality work.
              </p>
            </div>

            {/* Category 1: Office & Computer Productivity */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 mb-3 text-slate-900 font-bold text-sm">
                <FileSpreadsheet className="w-4 h-4 text-blue-600" />
                <span>Computer & Office Productivity Skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {USER_PROFILE.skills.office.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800 shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Category 2: AI & Innovation Tools */}
            <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200/80">
              <div className="flex items-center gap-2 mb-3 text-blue-950 font-bold text-sm">
                <Cpu className="w-4 h-4 text-blue-600" />
                <span>AI Tools & Prompt Engineering Skills</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {USER_PROFILE.skills.digitalAndAI.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-xs font-medium text-blue-900 shadow-2xs flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-blue-500" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Summary note */}
            <div className="p-4 rounded-xl bg-slate-900 text-white text-xs leading-relaxed flex items-center justify-between gap-4">
              <div>
                <span className="font-semibold text-blue-300">How these skills benefit your business:</span>{" "}
                Fast creation times, polished graphics, professional copy, and cost savings passed directly to you!
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
