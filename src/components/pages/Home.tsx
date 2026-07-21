import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Award, Flame, CheckCircle2, MessageCircle, Phone, Laptop, Database, Activity, TrendingUp, ShieldCheck, Settings, Star, Sparkles, ArrowUpRight } from "lucide-react";

interface HomeProps {
  onNavigate: (page: string, tabOrSection?: string) => void;
  onOpenQuote: () => void;
  onOpenAudit: () => void;
}

export default function Home({ onNavigate, onOpenQuote, onOpenAudit }: HomeProps) {
  return (
    <div className="space-y-20 sm:space-y-28 pb-16" id="home-page-container">
      
      {/* 1. Hero Banner Section with Modern Floating Grid & Radial Glows */}
      <section className="relative overflow-hidden bg-white pt-8 pb-20 md:py-32" id="home-hero">
        {/* Ambient background designs */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/40 to-purple-100/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-indigo-50/50 to-pink-50/50 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Premium Typography & Actions */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white text-[11px] uppercase tracking-widest font-black rounded-full border border-slate-800 shadow-sm"
              >
                <Award size={12} className="text-yellow-400" /> Lucknow's Elite Web & SEO Agency
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 leading-[1.1] tracking-tight"
              >
                We Craft Blazing Fast{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-500 bg-clip-text text-transparent">
                  Web Experiences
                </span>{" "}
                That Convert Visitors
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium"
              >
                At RS Webify Pvt. Ltd., we combine pure software engineering with conversion science. We design custom corporate profiles, high-speed Shopify stores, and local SEO systems engineered to dominate Lucknow directories.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <button
                  onClick={onOpenQuote}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-sm rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Schedule Free Consult 
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                
                <button
                  onClick={() => onNavigate("pricing")}
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 font-extrabold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Estimate Project Budget
                </button>
              </motion.div>

              {/* Sophisticated Metrics Grid */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="pt-8 border-t border-slate-100 grid grid-cols-3 gap-6 text-center lg:text-left max-w-lg mx-auto lg:mx-0"
              >
                <div className="space-y-1">
                  <span className="block text-2xl md:text-3xl font-black text-slate-900 font-mono tracking-tight">150+</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block leading-none">Lucknow Clients</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-2xl md:text-3xl font-black text-slate-900 font-mono tracking-tight">98%</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block leading-none">Retention Rate</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-2xl md:text-3xl font-black text-slate-900 font-mono tracking-tight">1.2s</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block leading-none">Avg. Load Speed</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Hero Visual Showcase Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative w-full max-w-md bg-white border border-slate-150 p-5 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.08)] flex flex-col gap-5 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-shadow duration-300"
              >
                {/* Upper Left Overlay Widget */}
                <div className="absolute -top-5 -left-5 bg-white border border-slate-100 p-3.5 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex items-center gap-2.5 z-10">
                  <div className="p-1.5 bg-green-50 text-green-600 rounded-lg">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase leading-none tracking-wider">SEO Standard</span>
                    <span className="text-xs font-black text-slate-900">Schema Integrated</span>
                  </div>
                </div>

                {/* Lower Right Overlay Widget */}
                <div className="absolute -bottom-5 -right-5 bg-slate-950 p-3.5 rounded-2xl shadow-xl flex items-center gap-2.5 z-10 text-white">
                  <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg">
                    <Flame size={18} fill="currentColor" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 block uppercase leading-none tracking-wider">Speed benchmark</span>
                    <span className="text-xs font-black text-white">99/100 Core Vitals</span>
                  </div>
                </div>

                {/* Hero Main Graphic Showcase */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl overflow-hidden aspect-[4/3] relative flex items-center justify-center group shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80"
                    alt="RS Webify Design Team"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5 text-white">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        <Sparkles size={12} className="text-yellow-400 animate-pulse" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-300">Engineering Lab</span>
                      </div>
                      <p className="text-xs font-medium text-slate-100">
                        Crafting elite-tier software systems at Aliganj, Lucknow.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Interactive Connect Actions */}
                <div className="grid grid-cols-2 gap-3 text-center text-xs">
                  <a
                    href="https://wa.me/918808913837"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 bg-green-50 hover:bg-green-100 text-green-700 font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 border border-green-100 shadow-sm"
                  >
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                  <a
                    href="tel:+918318913837"
                    className="py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 border border-blue-100 shadow-sm"
                  >
                    <Phone size={15} /> Call Center
                  </a>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Services Grid Bento-Teaser Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" id="services-teaser">
        <div className="bg-gradient-to-br from-slate-50 to-white py-12 px-6 sm:px-12 rounded-3xl border border-slate-150 space-y-12 shadow-sm">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200/60 pb-8">
            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 block">Digital Capabilities</span>
              <h3 className="text-3xl font-black text-slate-950 tracking-tight">Our Enterprise Competencies</h3>
            </div>
            <button
              onClick={() => onNavigate("services")}
              className="text-xs font-black text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer group"
            >
              Explore Detailed Services 
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Business & Corporate Portals",
                desc: "High-end corporate layouts with custom wireframes, bulletproof SSL structures, interactive lead-capture, and direct calendar synchronizations.",
                icon: <Laptop className="text-blue-600" size={20} />,
                tag: "website"
              },
              {
                title: "E-Commerce & High-Speed Hubs",
                desc: "Secure Shopify or headless setups integrated with direct Razorpay / UPI routing, optimized checkouts, and abandoned cart WhatsApp notifications.",
                icon: <Database className="text-purple-600" size={20} />,
                tag: "website"
              },
              {
                title: "Local Lucknow SEO Campaigns",
                desc: "Dominate search feeds in Hazratganj, Gomti Nagar & Aliganj. Complete GMB map optimizations, FAQ schemas, and citation syndications.",
                icon: <TrendingUp className="text-emerald-600" size={20} />,
                tag: "marketing"
              }
            ].map((srv, idx) => (
              <div 
                key={idx} 
                className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col justify-between space-y-6 hover:shadow-lg hover:border-slate-200 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-slate-50 group-hover:bg-blue-50/50 rounded-xl border border-slate-100 w-fit transition-colors">{srv.icon}</div>
                  <h4 className="font-extrabold text-sm text-slate-950 group-hover:text-blue-600 transition-colors">{srv.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{srv.desc}</p>
                </div>
                <button
                  onClick={() => onNavigate("services", srv.tag)}
                  className="text-xs font-extrabold text-blue-600 group-hover:text-blue-800 text-left flex items-center gap-1 transition-colors cursor-pointer"
                >
                  Learn Specifications &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pure Craftsmanship & Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="craftsmanship-stats">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-600 block">Engineered for Performance</span>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              Say No to Clunky Builders. Say Yes to Pure Code.
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
              We design with strict performance budgets. Traditional Lucknow agencies drag pages down with heavy visual editors and bloated plugins. We hand-write pristine TypeScript structures and integrate clean JSON-LD schemas to guarantee blazing fast visitor conversions.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-800 pt-2">
              {[
                "Pristine custom hand-written code",
                "Ultra-light speed optimized assets",
                "Advanced JSON-LD SEO Schema integration",
                "Robust HIPAA & transaction level security",
              ].map((feat, i) => (
                <div key={i} className="flex gap-2.5 items-center">
                  <CheckCircle2 className="text-green-500 shrink-0" size={16} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento-Styled Big Metrics Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { metric: "1.2s", label: "Average Page Load Speed", desc: "Leaves competitors in Hazratganj trailing." },
              { metric: "+220%", label: "Patient Inquiry Increase", desc: "Calculated benchmark for Lucknow Care." },
              { metric: "99/100", label: "Core Web Vitals Index", desc: "Perfect diagnostics on Google PageSpeed." },
              { metric: "150+", label: "Successful Projects Live", desc: "From corporate profiles to custom apps." }
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="p-6 bg-white border border-slate-150 rounded-2xl space-y-2 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="block text-3xl font-black font-mono text-blue-600 tracking-tight">{stat.metric}</span>
                <span className="block text-xs font-bold text-slate-900 leading-tight">{stat.label}</span>
                <span className="block text-[10px] text-slate-400 font-medium leading-normal">{stat.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Industries Vertical Carousel/Card Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="industries-teaser">
        <div className="bg-slate-950 text-white py-16 px-8 sm:px-16 rounded-3xl relative overflow-hidden shadow-2xl">
          {/* Subtle cosmic grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-5" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-300 text-[10px] uppercase tracking-widest font-black rounded border border-blue-500/20">
                Industry Solutions
              </span>
              <h3 className="text-3xl font-black leading-tight tracking-tight">Tailored Architecture For Every Sector</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                We design custom systems targeted at user behavior. From real-estate platforms integrated with dynamic coordinate map search grids to medical scheduler calendars, we map every click path carefully.
              </p>
              <button
                onClick={() => onNavigate("industries")}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Learn Vertical Specs &rarr;
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { title: "Healthcare", feature: "Clinic Calendars", badge: "Live Sync" },
                { title: "Real Estate", feature: "Property Catalogs", badge: "Blueprints" },
                { title: "Education", feature: "LMS Syllabus Boards", badge: "Admin Controls" },
                { title: "Restaurant", feature: "WhatsApp Orders", badge: "UPI Checkout" },
                { title: "Construction", feature: "Architect Profiles", badge: "3D Graphics" },
                { title: "Finance", feature: "ROI Calculators", badge: "Excel Export" }
              ].map((ind, i) => (
                <div 
                  key={i} 
                  className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 group relative"
                >
                  <span className="absolute top-3 right-3 text-[8px] font-bold text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded uppercase tracking-wider group-hover:text-blue-300 transition-colors">
                    {ind.badge}
                  </span>
                  <span className="block text-xs font-black text-white">{ind.title}</span>
                  <span className="block text-[10px] text-slate-400 font-medium">{ind.feature}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. Featured Elite Testimonial Card */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8" id="testimonials">
        <div className="space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 block">Validated Authority</span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">What Lucknow Business Leaders Say</h3>
        </div>
        
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-150 shadow-md relative space-y-6">
          <div className="flex justify-center gap-1.5 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium italic">
            "RS Webify Pvt. Ltd. completely rebuilt our premium property portal in Gomti Nagar. Not only did they complete it ahead of our tight launch timeline, but our Google speed rank went straight to 98/100. We secured over 70 verified organic leads in Hazratganj search directories in the first month alone!"
          </p>
          
          <div className="pt-2">
            <span className="block font-black text-slate-900 text-xs sm:text-sm">— Project Director, Luxury Real Estate Lucknow</span>
            <span className="block text-[10px] text-slate-400 font-bold mt-0.5">Aliganj Tech Office Partner Client</span>
          </div>
        </div>
      </section>

      {/* 6. Standard Free Audit Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="home-audit-cta">
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-16 text-center space-y-6 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-5" />
          
          <h4 className="text-3xl font-black tracking-tight max-w-2xl mx-auto leading-tight">
            Is Your Website Costing You Prospective Clients?
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
            Get a comprehensive 9-point technical SEO and speed diagnostics audit sheet. We will scan your schema validation tags, SSL layers, load times, and local keyword ranks for free.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onOpenAudit}
              className="px-8 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              Request Free SEO Speed Audit
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs rounded-xl border border-slate-700 hover:border-slate-600 transition-all cursor-pointer"
            >
              Consult Lucknow Engineers
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
