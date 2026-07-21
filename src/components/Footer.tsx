import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Linkedin, Twitter, Facebook, Check } from "lucide-react";
import Logo from "./Logo";

interface FooterProps {
  onNavigate: (page: string, tabOrSection?: string) => void;
  onOpenQuote: () => void;
  onOpenAudit: () => void;
}

export default function Footer({ onNavigate, onOpenQuote, onOpenAudit }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch("https://formspree.io/f/mpqvqave", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          email,
          formType: "Newsletter Subscription",
          _subject: `New RS Webify Newsletter Subscription: ${email}`
        }),
      });
    } catch (err) {
      console.error(err);
    }
    setSubscribed(true);
    setEmail("");
  };

  const handleNavClick = (page: string, tabOrSection?: string) => {
    onNavigate(page, tabOrSection);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900" id="agency-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Upper Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* 1. Brand info Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo light={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              RS Webify Pvt. Ltd. is Lucknow's premier digital marketing and full-stack software development agency. We craft lightning-fast web architectures, high-ROI search marketing, and responsive business portals designed to convert visitors into clients.
            </p>
            {/* Social media links */}
            <div className="flex gap-2.5">
              {[
                { icon: <Linkedin size={16} />, url: "https://linkedin.com" },
                { icon: <Twitter size={16} />, url: "https://twitter.com" },
                { icon: <Facebook size={16} />, url: "https://facebook.com" },
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white transition-colors flex items-center justify-center border border-slate-800"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. Solutions column */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-black uppercase text-white tracking-widest block">Our Solutions</span>
            <ul className="space-y-2 text-xs">
              {[
                { label: "Corporate Website Development", page: "services", tag: "website" },
                { label: "Shopify & WooCommerce Hubs", page: "services", tag: "website" },
                { label: "Custom Software & CRM", page: "services", tag: "software" },
                { label: "Website Speed Tuning", page: "services", tag: "speed" },
                { label: "Local Lucknow SEO Maps", page: "services", tag: "marketing" },
                { label: "Professional Portals", page: "services", tag: "website" },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(link.page, link.tag)}
                    className="hover:text-white hover:underline transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Resources column (No AI playground!) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-black uppercase text-white tracking-widest block">Resources & Company</span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onOpenAudit} className="hover:text-white hover:underline text-left cursor-pointer">
                  Free SEO Speed Audit
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("pricing")} className="hover:text-white hover:underline text-left cursor-pointer">
                  Website Cost Calculator
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("about")} className="hover:text-white hover:underline text-left cursor-pointer">
                  About Us (Company)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("blog")} className="hover:text-white hover:underline text-left cursor-pointer">
                  Insights & SEO Blog
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("contact")} className="hover:text-white hover:underline text-left cursor-pointer">
                  In-office Map & Contacts
                </button>
              </li>
            </ul>
          </div>

          {/* 4. Contact & Location Column */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-black uppercase text-white tracking-widest block">Lucknow Agency Office</span>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex gap-2 items-start">
                <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>Sector B, Aliganj, Lucknow, Uttar Pradesh 226024</span>
              </li>
              <li className="flex gap-2 items-center">
                <Mail size={16} className="text-blue-500 shrink-0" />
                <a href="mailto:hello@rswebify.in" className="hover:text-white transition-colors">
                  hello@rswebify.in
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Phone size={16} className="text-blue-500 shrink-0" />
                <a href="tel:+918318913837" className="hover:text-white transition-colors">
                  +91 83189 13837
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <MessageSquare size={16} className="text-green-500 shrink-0" />
                <a href="https://wa.me/918808913837" className="hover:text-white transition-colors">
                  +91 88089 13837
                </a>
              </li>
            </ul>

            {/* Newsletter Input */}
            <div className="pt-2">
              <span className="text-[10px] font-bold text-white uppercase block mb-1.5">Subscribe to Marketing Newsletter</span>
              {subscribed ? (
                <div className="p-2 bg-slate-900 border border-slate-800 text-green-400 text-xs rounded-lg flex items-center gap-1.5">
                  <Check size={14} /> Subscribed successfully!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-1.5 bg-slate-900 border border-slate-800 p-1.5 rounded-xl items-center w-full">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full bg-transparent border-0 text-xs text-white focus:outline-none focus:ring-0 px-2 placeholder:text-slate-600 min-w-0"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Lucknow Google Map Location */}
        <div className="border-t border-slate-900 pt-8" id="lucknow-office-map">
          <div className="bg-slate-900 rounded-xl overflow-hidden p-1 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="p-4 space-y-1">
              <span className="text-[9px] uppercase tracking-widest font-extrabold text-blue-400 block">Location Coordinates</span>
              <h5 className="font-bold text-sm text-white">Aliganj, Lucknow Office Location</h5>
              <p className="text-xs text-slate-500">Centrally located close proximity to Kapoorthala intersection for immediate consultations.</p>
            </div>
            <div className="w-full md:w-96 h-28 rounded-lg overflow-hidden relative shrink-0 bg-slate-950 border border-slate-800 flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:12px_12px] opacity-10" />
              <div className="z-10 text-center space-y-1.5">
                <MapPin className="text-red-500 mx-auto animate-bounce" size={24} />
                <span className="block font-mono text-[10px] text-slate-300">Lat: 26.8922° N, Lon: 80.9388° E</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Base bottom */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>© 2026 RS Webify Pvt. Ltd. All rights reserved.</p>
            <p className="text-[10px] text-slate-600">Aliganj Office Registered Company. Built with Google Gemini Pro.</p>
          </div>
          <div className="flex gap-4 flex-wrap justify-center">
            {["Privacy Policy", "Terms & Conditions", "Refund Policy", "Cookie Policy", "Sitemap"].map((term) => (
              <a key={term} href="#" className="hover:text-slate-300 transition-colors">
                {term}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
