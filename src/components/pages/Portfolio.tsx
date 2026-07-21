import React from "react";
import PortfolioShowcase from "../PortfolioShowcase";

export default function Portfolio() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600">Client Case Studies</span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Our Premium Client Worksheets</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Explore the exact metrics achieved for local hospitals, multi-vendor marketplaces, corporate builders, and coaching centers in Lucknow.
        </p>
      </div>

      {/* Portfolio Showcase Grid */}
      <PortfolioShowcase />

    </div>
  );
}
