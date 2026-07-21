import React, { useState } from "react";
import { Phone, MessageCircle, Menu, X, ChevronDown, Award, Globe, Shield, Calendar, ShieldAlert, BookOpen, Calculator, FileSpreadsheet, Layers, Briefcase, HelpCircle, Users, Activity, Target, Zap, Settings } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string, tabOrSection?: string) => void;
  onOpenQuote: () => void;
  onOpenAudit: () => void;
}

export default function Header({ currentPage, onNavigate, onOpenQuote, onOpenAudit }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (page: string, tabOrSection?: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(page, tabOrSection);
    // Scroll to top of page
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100" id="sticky-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div onClick={() => handleNavClick("home")} className="cursor-pointer">
            <Logo />
          </div>

          {/* Desktop Navigation Structure with Mega Menus */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 h-full text-[11px] xl:text-xs">
            <button
              onClick={() => handleNavClick("home")}
              className={`text-[11px] xl:text-xs font-bold transition-colors py-8 border-b-2 cursor-pointer ${
                currentPage === "home" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
              }`}
            >
              Home
            </button>

            {/* 1. Services Mega Menu (Hover triggered) */}
            <div className="relative group h-full flex items-center">
              <button
                onClick={() => handleNavClick("services")}
                className={`text-[11px] xl:text-xs font-bold transition-colors py-8 flex items-center gap-1 border-b-2 cursor-pointer ${
                  currentPage === "services" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
                }`}
              >
                Services <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>
              
              {/* Mega Dropdown Panel */}
              <div className="absolute top-20 left-1/2 -translate-x-1/4 w-[56rem] bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-3 gap-6 z-50">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-extrabold text-blue-600 border-b border-slate-50 pb-1.5">
                    <Layers size={12} /> Website Solutions
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { label: "Corporate Website Development", desc: "Premium brand portfolios" },
                      { label: "E-commerce & Storefront Hubs", desc: "Shopify & WooCommerce platforms" },
                      { label: "WordPress & CMS Web Design", desc: "Easily manageable business sites" },
                      { label: "Custom Landing Page Design", desc: "High-conversion lead funnels" },
                      { label: "Website Redesign & Tuning", desc: "Modernize styling & conversion paths" },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick("services", "website")}
                        className="text-left py-1 hover:bg-slate-50 rounded px-2 transition-colors group/item"
                      >
                        <span className="block text-xs font-bold text-slate-800 group-hover/item:text-blue-600">{item.label}</span>
                        <span className="block text-[10px] text-slate-400">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-extrabold text-purple-600 border-b border-slate-50 pb-1.5">
                    <Target size={12} /> Growth & SEO
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { label: "Local Lucknow SEO Maps", desc: "Dominate Aliganj & Gomti Nagar search" },
                      { label: "Technical Speed Diagnostics", desc: "Core Web Vitals load tuning" },
                      { label: "Digital Marketing & PPC Ads", desc: "High-ROI Google & Meta campaigns" },
                      { label: "Corporate Content Strategy", desc: "Rank for high-intent business terms" },
                      { label: "SSL Setup & Security Audits", desc: "Secure transaction compliance" },
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick("services", "marketing")}
                        className="text-left py-1 hover:bg-slate-50 rounded px-2 transition-colors group/item"
                      >
                        <span className="block text-xs font-bold text-slate-800 group-hover/item:text-purple-600">{item.label}</span>
                        <span className="block text-[10px] text-slate-400">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[9px] uppercase font-bold rounded">Featured Tech</span>
                    <h5 className="font-extrabold text-xs text-slate-900 mt-1">Struggling with slow loading times?</h5>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      Slow websites lose up to 40% of their prospective leads. Get a detailed speed optimization roadmap and rank first page on Google.
                    </p>
                  </div>
                  <button
                    onClick={onOpenAudit}
                    className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-xs rounded-lg transition-colors shadow-md"
                  >
                    Request Free Audit Report
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Industries Mega Menu (Hover triggered) */}
            <div className="relative group h-full flex items-center">
              <button
                onClick={() => handleNavClick("industries")}
                className={`text-[11px] xl:text-xs font-bold transition-colors py-8 flex items-center gap-1 border-b-2 cursor-pointer ${
                  currentPage === "industries" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
                }`}
              >
                Industries <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>
              
              <div className="absolute top-20 left-1/2 -translate-x-1/3 w-[44rem] bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-6 z-50">
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Business & Professional</div>
                  <div className="grid grid-cols-1 gap-1">
                    {["Healthcare Websites", "Real Estate Portals", "Construction Portfolios", "Financial Dashboards"].map((ind, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick("industries", ind.split(" ")[0].toLowerCase())}
                        className="text-left text-xs font-bold text-slate-700 hover:text-blue-600 py-1.5 px-2 hover:bg-slate-50 rounded transition-colors"
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Consumer & Social</div>
                  <div className="grid grid-cols-1 gap-1">
                    {["Education & LMS Hubs", "Restaurant & Cafe Menus", "Retail & E-commerce", "Travel & Tourism Booking"].map((ind, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick("industries", ind.split(" ")[0].toLowerCase())}
                        className="text-left text-xs font-bold text-slate-700 hover:text-blue-600 py-1.5 px-2 hover:bg-slate-50 rounded transition-colors"
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Portfolio Mega Menu (Hover triggered) */}
            <div className="relative group h-full flex items-center">
              <button
                onClick={() => handleNavClick("portfolio")}
                className={`text-[11px] xl:text-xs font-bold transition-colors py-8 flex items-center gap-1 border-b-2 cursor-pointer ${
                  currentPage === "portfolio" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
                }`}
              >
                Portfolio <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>

              <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[40rem] bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-4 z-50">
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Case Studies by Service</div>
                  <div className="grid grid-cols-1 gap-1">
                    {["Website Projects", "Ecommerce Projects", "SEO Projects", "PPC Campaigns", "Software Projects"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleNavClick("portfolio", cat)}
                        className="text-left text-xs font-bold text-slate-700 hover:text-blue-600 py-1 px-2 hover:bg-slate-50 rounded transition-colors block"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-purple-700 block">Recent Milestone</span>
                    <h6 className="font-extrabold text-xs text-slate-900">+220% Patient Booking Increase</h6>
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Read how we launched Lucknow Care multi-clinic portal with automatic Google Calendar scheduling.
                    </p>
                  </div>
                  <button
                    onClick={() => handleNavClick("portfolio")}
                    className="text-xs text-purple-700 hover:text-purple-900 font-extrabold hover:underline text-left mt-2 flex items-center gap-1"
                  >
                    View All Success Cases →
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Resources Mega Menu (Hover triggered) */}
            <div className="relative group h-full flex items-center">
              <button
                className="text-[11px] xl:text-xs font-bold text-slate-700 hover:text-blue-600 transition-colors py-8 flex items-center gap-1 border-b-2 border-transparent cursor-pointer"
              >
                Resources <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>

              <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[40rem] bg-white border border-slate-100 shadow-2xl rounded-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 grid grid-cols-2 gap-6 z-50">
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Free Spec Planning Tools</div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleNavClick("pricing")}
                      className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg text-left"
                    >
                      <Calculator size={16} className="text-blue-600 shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Website Cost Calculator</span>
                        <span className="block text-[10px] text-slate-400">Estimate specifications live</span>
                      </div>
                    </button>
                    
                    <button
                      onClick={onOpenAudit}
                      className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg text-left"
                    >
                      <Activity size={16} className="text-purple-600 shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800">SEO & Speed Audit Tool</span>
                        <span className="block text-[10px] text-slate-400">Run immediate page speed checks</span>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Learning Center</div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleNavClick("blog")}
                      className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg text-left"
                    >
                      <BookOpen size={16} className="text-pink-600 shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Our Technical Blog</span>
                        <span className="block text-[10px] text-slate-400">Industry insights & SEO advice</span>
                      </div>
                    </button>

                    <button
                      onClick={() => handleNavClick("home")}
                      className="flex items-center gap-3 p-1.5 hover:bg-slate-50 rounded-lg text-left"
                    >
                      <HelpCircle size={16} className="text-teal-600 shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800">General FAQs</span>
                        <span className="block text-[10px] text-slate-400">Answers regarding support SLAs</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Company Mega Menu (Hover triggered) */}
            <div className="relative group h-full flex items-center">
              <button
                onClick={() => handleNavClick("about")}
                className={`text-[11px] xl:text-xs font-bold transition-colors py-8 flex items-center gap-1 border-b-2 cursor-pointer ${
                  currentPage === "about" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
                }`}
              >
                Company <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>

              <div className="absolute top-20 right-0 w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 space-y-3.5 z-50">
                <div className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 border-b border-slate-50 pb-1.5">Who We Are</div>
                <div className="flex flex-col gap-2 text-left">
                  <button
                    onClick={() => handleNavClick("about")}
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 text-left py-1"
                  >
                    About RS Webify Pvt. Ltd.
                  </button>
                  <button
                    onClick={() => handleNavClick("about")}
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 text-left py-1"
                  >
                    Our Agile Design Process
                  </button>
                  <div className="flex justify-between items-center py-1">
                    <button
                      onClick={() => handleNavClick("about")}
                      className="text-xs font-bold text-slate-700 hover:text-blue-600 text-left"
                    >
                      Careers / Join Team
                    </button>
                    <span className="text-[8px] font-black uppercase text-green-700 bg-green-50 border border-green-100 px-1.5 py-0.5 rounded">
                      Hiring
                    </span>
                  </div>
                  <button
                    onClick={() => handleNavClick("contact")}
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 text-left py-1 border-t border-slate-50 mt-1 pt-2"
                  >
                    Contact & Aliganj Office Map
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleNavClick("pricing")}
              className={`text-[11px] xl:text-xs font-bold transition-colors py-8 border-b-2 cursor-pointer ${
                currentPage === "pricing" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
              }`}
            >
              Pricing
            </button>

            <button
              onClick={() => handleNavClick("blog")}
              className={`text-[11px] xl:text-xs font-bold transition-colors py-8 border-b-2 cursor-pointer ${
                currentPage === "blog" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
              }`}
            >
              Blog
            </button>

            <button
              onClick={() => handleNavClick("contact")}
              className={`text-[11px] xl:text-xs font-bold transition-colors py-8 border-b-2 cursor-pointer ${
                currentPage === "contact" ? "text-blue-600 border-blue-600" : "text-slate-700 hover:text-blue-600 border-transparent"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Contact Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            {/* Call button */}
            <a
              href="tel:+918318913837"
              className="hidden xl:flex p-2.5 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors items-center justify-center gap-1.5 text-xs font-bold"
              title="Call Us Directly"
            >
              <Phone size={14} className="text-blue-600" />
              <span>Call</span>
            </a>

            {/* WhatsApp button */}
            <a
              href="https://wa.me/918808913837"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex p-2.5 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 text-green-700 hover:text-green-900 transition-colors items-center justify-center gap-1.5 text-xs font-bold"
              title="Chat on WhatsApp"
            >
              <MessageCircle size={14} className="text-green-600" />
              <span>WhatsApp</span>
            </a>

            {/* Get Free Quote CTA */}
            <button
              onClick={onOpenQuote}
              className="px-4 py-2.5 xl:px-5 xl:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-[11px] xl:text-xs rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>

          {/* Hamburger toggle (Mobile) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenQuote}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[10px] rounded-lg shadow"
            >
              Quote
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Responsive mobile drawer overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-2xl p-6 space-y-4 animate-slideDown z-50">
          <nav className="flex flex-col gap-3">
            <button onClick={() => handleNavClick("home")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Home</button>
            <button onClick={() => handleNavClick("about")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">About Us</button>
            <button onClick={() => handleNavClick("services")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Services</button>
            <button onClick={() => handleNavClick("industries")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Industries</button>
            <button onClick={() => handleNavClick("portfolio")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Our Portfolio</button>
            <button onClick={() => handleNavClick("pricing")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Plans & Pricing</button>
            <button onClick={() => handleNavClick("blog")} className="text-left text-sm font-bold text-slate-800 py-1 border-b border-slate-50">Insights Blog</button>
            <button onClick={() => handleNavClick("contact")} className="text-left text-sm font-bold text-slate-800 py-1">Contact Us</button>
          </nav>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="tel:+918318913837"
              className="w-full py-2.5 bg-slate-50 rounded-lg text-slate-700 font-bold text-xs flex items-center justify-center gap-1 border border-slate-100"
            >
              <Phone size={14} className="text-blue-600" /> Call Direct
            </a>
            <a
              href="https://wa.me/918808913837"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-green-50 rounded-lg text-green-700 font-bold text-xs flex items-center justify-center gap-1 border border-green-100"
            >
              <MessageCircle size={14} className="text-green-600" /> WhatsApp
            </a>
          </div>

          <button
            onClick={() => { setIsMobileMenuOpen(false); onOpenAudit(); }}
            className="w-full py-2.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-lg text-center border border-purple-100"
          >
            Free SEO Website Audit
          </button>
        </div>
      )}
    </header>
  );
}
