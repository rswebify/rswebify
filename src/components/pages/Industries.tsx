import React, { useState } from "react";
import { CheckCircle2, ChevronRight, Layout, Key, BookOpen, Utensils, HardHat, DollarSign } from "lucide-react";

interface IndustriesProps {
  initialTab?: string;
  onOpenQuote: () => void;
}

export default function Industries({ initialTab = "all", onOpenQuote }: IndustriesProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const INDUSTRIES = [
    {
      id: "healthcare",
      title: "Healthcare Website Design",
      category: "healthcare",
      icon: <Layout className="text-blue-600" size={24} />,
      results: "+220% Patient Booking jump",
      desc: "HIPAA-compliant, highly secure medical portals designed to handle online patient bookings, calendar synchronization, and digital doctor profiles. Optimized to rank for hyper-local Lucknow clinic queries.",
      specs: ["Interactive scheduling calendars", "HIPAA-compliant Lead Capture", "Doctor list and bio wireframes", "Local clinical Schema markups"]
    },
    {
      id: "real",
      title: "Real Estate Property Portal",
      category: "real",
      icon: <Key className="text-purple-600" size={24} />,
      results: "+180% Qualified property leads",
      desc: "Premium real estate catalogs optimized for luxury Lucknow flats and Aliganj builders. Supports custom filter searches, high-resolution property maps, and secure inquiry forms.",
      specs: ["High-res listing photo sheets", "Interactive Google map coordinates", "Custom multi-step contact boxes", "Dynamic broker dashboard APIs"]
    },
    {
      id: "education",
      title: "Education & LMS Hubs",
      category: "education",
      icon: <BookOpen className="text-teal-600" size={24} />,
      results: "+140% Course Registrations boost",
      desc: "Redesigned learning management hubs optimized for schools and coaching institutes. Configured with schema markup, course syllabus downloads, and direct parent enquiry routing.",
      specs: ["PDF syllabus download gates", "Course schema search indexing", "Student enquiry contact forms", "Responsive test schedules layout"]
    },
    {
      id: "restaurant",
      title: "Restaurant & Cafe Menus",
      category: "restaurant",
      icon: <Utensils className="text-amber-600" size={24} />,
      results: "1.2s instant mobile load speed",
      desc: "Highly optimized digital food menu systems. Customers can select dishes directly and click to complete orders over WhatsApp, saving expensive food aggregator commissions.",
      specs: ["WhatsApp ordering routing API", "Mobile-first instant menu slider", "High-speed schema tagging", "Digital menu QR code generator"]
    },
    {
      id: "construction",
      title: "Construction Luxury Portfolio",
      category: "construction",
      icon: <HardHat className="text-orange-600" size={24} />,
      results: "78 Qualified Leads in 30 days",
      desc: "Bento-style luxury layouts designed to showcase civil architectural works, site blueprints, walkthrough videos, and detailed spec planning sheets.",
      specs: ["Walkthrough video embeds", "Bento-grid project gallery sheets", "Secure cost estimate calculators", "Downloadable project blueprints"]
    },
    {
      id: "finance",
      title: "Secure Wealth & Finance Advisor",
      category: "finance",
      icon: <DollarSign className="text-emerald-600" size={24} />,
      results: "+340% Conversions via calculators",
      desc: "Highly professional brand interfaces built to showcase financial advisory services, paired with dynamic loan or ROI cost-benefit simulators that capture premium investor leads.",
      specs: ["Interactive ROI / EMI Simulator", "Dynamic graph visualization", "Secure SSL encryption protocol", "MailerLite CRM subscriber sync"]
    }
  ];

  const filtered = INDUSTRIES.filter(i => activeTab === "all" || i.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600">Tailored Target Verticals</span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Industry Specific Solutions</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Each vertical receives unique UI components and specific search schema integration mapped to drive client inquiries.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2 flex-wrap border-b border-slate-100 pb-6">
        {[
          { id: "all", label: "All Sectors" },
          { id: "healthcare", label: "Healthcare" },
          { id: "real", label: "Real Estate" },
          { id: "education", label: "Education" },
          { id: "restaurant", label: "Restaurant" },
          { id: "construction", label: "Construction" },
          { id: "finance", label: "Finance" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              // Map some variations if clicked from header
              if (tab.id === "healthcare") setActiveTab("healthcare");
              else if (tab.id === "real") setActiveTab("real");
              else if (tab.id === "education") setActiveTab("education");
              else if (tab.id === "restaurant") setActiveTab("restaurant");
              else if (tab.id === "construction") setActiveTab("construction");
              else if (tab.id === "finance") setActiveTab("finance");
              else setActiveTab("all");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === tab.id
                ? "bg-purple-600 text-white shadow-md shadow-purple-100"
                : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filtered.map(ind => (
          <div
            key={ind.id}
            className="bg-white border border-slate-100 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 w-fit shrink-0">
                    {ind.icon}
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900">{ind.title}</h3>
                </div>
                <span className="text-[10px] bg-green-50 text-green-700 border border-green-100 font-extrabold px-2.5 py-1 rounded-full shrink-0">
                  {ind.results}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {ind.desc}
              </p>

              {/* Specifications checklist */}
              <div className="pt-3 border-t border-slate-50 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Standard Features Included:</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-bold">
                  {ind.specs.map((spec, i) => (
                    <li key={i} className="flex gap-1.5 items-center">
                      <CheckCircle2 size={14} className="text-blue-500 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">Lucknow Aliganj Developers SLA</span>
              <button
                onClick={onOpenQuote}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl transition-all flex items-center gap-1.5"
              >
                Discuss Sector Wireframe <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
