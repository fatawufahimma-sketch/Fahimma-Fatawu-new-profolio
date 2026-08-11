import React, { useState } from "react";
import { Play, Eye, Tag, Sparkles, X, ExternalLink, MessageSquare, Monitor, Image as ImageIcon, Video as VideoIcon, FileText } from "lucide-react";
import { PORTFOLIO_ITEMS } from "../config/profile";
import { PortfolioCategory, PortfolioItem } from "../types";

interface PortfolioProps {
  onRequestProject: (projectTitle: string, category: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onRequestProject }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories: { key: PortfolioCategory; label: string; icon: React.ReactNode }[] = [
    { key: "all", label: "All Samples", icon: <Sparkles className="w-4 h-4" /> },
    { key: "flyers", label: "Flyer Samples", icon: <FileText className="w-4 h-4" /> },
    { key: "images", label: "Image Samples", icon: <ImageIcon className="w-4 h-4" /> },
    { key: "videos", label: "Video Samples", icon: <VideoIcon className="w-4 h-4" /> },
    { key: "websites", label: "Website Samples", icon: <Monitor className="w-4 h-4" /> },
  ];

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Sample Demonstrations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Portfolio & Sample Projects
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Explore sample work created to demonstrate the high visual standards I deliver for local business flyers, social media graphics, promotional videos, and websites.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Container */}
                <div className="relative overflow-hidden bg-slate-900 aspect-4/3">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  />

                  {/* Mandatory Sample Project Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-500/90 backdrop-blur-md text-white text-[11px] font-bold shadow-md uppercase tracking-wider flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>Sample Project</span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium border border-white/20">
                    {item.categoryLabel}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {item.category === "videos" ? (
                      <div className="w-12 h-12 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    ) : (
                      <div className="px-4 py-2 rounded-xl bg-white/90 text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-blue-600" />
                        <span>View Details</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5">
                  <div className="text-xs font-semibold text-blue-600 mb-1">
                    {item.businessType}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Tools Tags Footer */}
              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                <div className="flex flex-wrap gap-1">
                  {item.toolsUsed.map((tool, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] text-slate-600 font-medium">
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:underline">
                  <span>Inspect</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 max-h-[90vh] flex flex-col my-auto relative">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase">
                  Sample Project
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {selectedItem.businessType}
                </span>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Preview Media */}
              <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 max-h-96 flex items-center justify-center relative">
                {selectedItem.category === "videos" && selectedItem.videoUrl ? (
                  <video
                    src={selectedItem.videoUrl}
                    controls
                    autoPlay
                    className="w-full max-h-96 object-contain"
                  />
                ) : (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full max-h-96 object-contain"
                  />
                )}
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-bold text-slate-900">{selectedItem.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {/* Tools Used */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Tools & Technologies Used:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.toolsUsed.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer CTA */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                Want a custom design similar to this for your business?
              </div>

              <button
                onClick={() => {
                  const title = selectedItem.title;
                  const cat = selectedItem.categoryLabel;
                  setSelectedItem(null);
                  onRequestProject(title, cat);
                }}
                className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Request Similar Project</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
