import React, { useState } from "react";
import { Laptop, Database, Activity, TrendingUp, ShieldCheck, Settings, ArrowRight, CheckCircle2, Award, Zap } from "lucide-react";

interface ServicesProps {
  initialTab?: string;
  onOpenQuote: () => void;
  onOpenAudit: () => void;
}

export default function Services({ initialTab = "all", onOpenQuote, onOpenAudit }: ServicesProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const SERVICES = [
    {
      id: "corp-web",
      title: "Business & Corporate Web Solutions",
      category: "website",
      desc: "Fully responsive, optimized corporate profiles mapping with secure conversion leads, SSL security layers, and modern wireframes. Centered around fast loading speeds.",
      features: ["Custom UI/UX Wireframes", "High-speed caching layers", "FAQ & Local Business Schemas", "Secure lead capture tables"],
      icon: <Laptop size={20} className="text-blue-600" />
    },
    {
      id: "ecom-web",
      title: "E-Commerce & Storefront Hubs",
      category: "website",
      desc: "Build massive product catalogs with WooCommerce, custom Liquid templates, or blazing-fast headless commerce. Complete checkout integration with Stripe UPI payment gateways.",
      features: ["Advanced filters & search mapping", "Stripe & Razorpay UPI gateways", "Automated WhatsApp cart recovery", "Dynamic invoice templates"],
      icon: <Database size={20} className="text-purple-600" />
    },
    {
      id: "wp-cms",
      title: "WordPress & CMS Web Design",
      category: "website",
      desc: "Get an easily manageable, custom-styled WordPress portal. We remove bloat plugins, configure static cache plugins, and ensure clients can easily update text and banner content.",
      features: ["Elementor / Gutenberg optimization", "Simplified layout editor boards", "Fast media streaming support", "Full database backup setup"],
      icon: <Settings size={20} className="text-emerald-600" />
    },
    {
      id: "speed-tune",
      title: "Website Speed Optimization",
      category: "speed",
      desc: "Slow websites lose over 40% of prospective clients. Our engineers conduct complete file compressions, render-blocking JS delays, and server caching to hit a 95+ PageSpeed Index.",
      features: ["Render-blocking script removals", "WebP image conversion scripts", "Nginx/Apache gzip caching", "Database index optimization"],
      icon: <Zap size={20} className="text-amber-600" />
    },
    {
      id: "local-seo",
      title: "Local Search Map SEO Campaigns",
      category: "marketing",
      desc: "Dominate Aliganj & Lucknow organic searches. We set up comprehensive local GMB maps routing, configure local citations, and design localized content sheets to drive actual call inquiries.",
      features: ["GMB Maps keyword optimizing", "High-conversion schema markups", "Local Lucknow directory citation", "Monthly keyword performance reports"],
      icon: <TrendingUp size={20} className="text-pink-600" />
    },
    {
      id: "custom-erp",
      title: "Custom Web Portals & CRM",
      category: "software",
      desc: "Dynamic employee management dashboards, internal billing databases, and specific industry workflow automations to improve operational performance.",
      features: ["Interactive dashboards", "Role-based permission tables", "Real-time sync APIs", "CSV/PDF spreadsheet exports"],
      icon: <Activity size={20} className="text-teal-600" />
    }
  ];

  const filtered = SERVICES.filter(s => activeTab === "all" || s.category === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn" id="services-page-container">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 block">Our Services Spectrum</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">Our Professional Services</h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
          Clean engineering, standards compliance, and high-converting digital assets designed to scale your business.
        </p>
      </div>

      {/* Navigation Filter Tabs */}
      <div className="flex justify-center gap-2 flex-wrap border-b border-slate-100 pb-6">
        {[
          { id: "all", label: "All Services" },
          { id: "website", label: "Web Solutions" },
          { id: "marketing", label: "Growth & SEO" },
          { id: "software", label: "Custom Software" },
          { id: "speed", label: "Speed Tuning" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Services Grid Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filtered.map(srv => (
          <div
            key={srv.id}
            className="bg-white border border-slate-150 p-6 md:p-9 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="p-3 bg-slate-50 group-hover:bg-blue-50/40 rounded-2xl border border-slate-100 w-fit shrink-0 transition-colors">
                  {srv.icon}
                </div>
                <div>
                  <span className="text-[8px] font-black uppercase text-blue-600 bg-blue-50 border border-blue-100/50 px-2.5 py-0.5 rounded tracking-wider">
                    {srv.category}
                  </span>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-950 mt-1.5">{srv.title}</h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                {srv.desc}
              </p>

              {/* Core Deliverables list */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Core Deliverables:</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 font-bold">
                  {srv.features.map((feat, i) => (
                    <li key={i} className="flex gap-2 items-center">
                      <CheckCircle2 size={15} className="text-green-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono font-bold">100% Mobile-Responsive SLA</span>
              <button
                onClick={onOpenQuote}
                className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-slate-950 font-extrabold text-xs rounded-xl border border-slate-200 hover:border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                Schedule Consult <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Benchmark CTA segment */}
      <section className="bg-slate-950 text-white p-8 sm:p-10 rounded-3xl border border-slate-900 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-5" />
        <div className="md:col-span-8 space-y-2 relative z-10">
          <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest block">Speed Benchmarks</span>
          <h4 className="font-extrabold text-sm sm:text-base md:text-lg">Ready to audit your website speed indices?</h4>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
            We will run deep diagnostics on media assets, server compression configurations, and file structures for free.
          </p>
        </div>
        <div className="md:col-span-4 flex justify-start md:justify-end relative z-10">
          <button
            onClick={onOpenAudit}
            className="w-full md:w-auto px-6 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg transition-colors cursor-pointer uppercase tracking-wider"
          >
            Run Free SEO speed check
          </button>
        </div>
      </section>

    </div>
  );
}
