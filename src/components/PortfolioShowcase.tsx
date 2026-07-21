import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, ArrowUpRight, CheckCircle2, ChevronRight, MessageSquare, Info } from "lucide-react";
import { Project } from "../types";

const PROJECTS: Project[] = [
  {
    id: "proj1",
    title: "Lucknow Care Multi-Clinic Portal",
    category: "Website Projects",
    industry: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80",
    results: "+220% Patient Bookings & Zero Double-booking errors",
    technologies: ["React.js", "Express.js", "Tailwind CSS", "Calendar Sync API"],
    summary: "Created a patient portal with Google Calendar routing, real-time booking, speed optimization, and HIPAA-compliant lead capture.",
  },
  {
    id: "proj2",
    title: "SpiceNectar Multi-Vendor Marketplace",
    category: "Ecommerce Projects",
    industry: "Restaurant",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
    results: "₹8.4L Monthly Sales, 1.2s page load speed",
    technologies: ["Shopify Store", "Custom Liquid", "WhatsApp API", "Stripe UPI"],
    summary: "Launched a fully responsive food ordering hub with deep multi-vendor dashboards, custom SMS cart routing, and UPI gateway integration.",
  },
  {
    id: "proj3",
    title: "Apex Aliganj Builders Portal",
    category: "Software Projects",
    industry: "Construction",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
    results: "78 Qualified Lead Inquiries in first 30 days",
    technologies: ["React.js", "MongoDB", "Tailwind CSS", "Lead CRM"],
    summary: "Built a bento-style luxury corporate portfolio to display high-resolution structural blueprints, site videos, and multi-step custom budget quotes.",
  },
  {
    id: "proj4",
    title: "Drona Classes Online LMS Hub",
    category: "Website Projects",
    industry: "Education",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
    results: "+140% Course Registrations, SEO page 1 rank",
    technologies: ["WordPress CMS", "Elementor", "Google Analytics", "FAQ Schema"],
    summary: "Redesigned a high-speed learning portal optimized with custom schema markups, integrated course syllabus PDF downloads, and student contact forms.",
  },
  {
    id: "proj5",
    title: "Gomti Wealth Advisory Dashboard",
    category: "Branding Projects",
    industry: "Finance",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
    results: "+340% Lead conversions via ROI Calculator",
    technologies: ["React.js", "D3.js Charts", "SEO Schema", "MailerLite Integrations"],
    summary: "Designed brand identity, premium logos, and an interactive lead-generation ROI calculator allowing Aliganj users to simulate monthly investment savings.",
  },
  {
    id: "proj6",
    title: "Omaxe Premium Residency Campaign",
    category: "PPC Campaigns",
    industry: "Real Estate",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
    results: "18.2% Conversion Rate, ₹1.2L Ads ROI Boost",
    technologies: ["PPC Landing Page", "Google Search Console", "Meta Pixel", "WhatsApp Chat"],
    summary: "Configured target location search ads, landing page design with custom forms, and dynamic exit-intent capture popups for luxury Lucknow apartments.",
  },
];

const CATEGORIES = ["All", "Website Projects", "Ecommerce Projects", "SEO Projects", "PPC Campaigns", "Branding Projects", "Software Projects"];
const INDUSTRIES = ["All", "Healthcare", "Restaurant", "Construction", "Education", "Finance", "Real Estate"];

export default function PortfolioShowcase() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedInd, setSelectedInd] = useState("All");
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchCat = selectedCat === "All" || proj.category === selectedCat;
    const matchInd = selectedInd === "All" || proj.industry === selectedInd;
    return matchCat && matchInd;
  });

  return (
    <div className="space-y-6" id="portfolio-showcase">
      {/* Filters Area */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-6">
        {/* Category Filters */}
        <div className="space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">By Service Category</span>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCat === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Industry Filters */}
        <div className="space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">By Industry</span>
          <div className="flex gap-2 flex-wrap">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setSelectedInd(ind)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedInd === ind
                    ? "bg-purple-600 text-white shadow-md shadow-purple-100"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Display */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-100 rounded-2xl text-slate-400">
          <Info size={32} className="mx-auto text-slate-300 mb-2" />
          <p className="text-xs font-bold">No projects match the selected filter combination.</p>
          <button
            onClick={() => { setSelectedCat("All"); setSelectedInd("All"); }}
            className="text-xs text-blue-600 font-extrabold mt-1 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group h-full"
            >
              {/* Image and badges */}
              <div className="relative h-44 bg-slate-100 overflow-hidden shrink-0">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                  {proj.category}
                </span>
                <span className="absolute top-3 right-3 bg-purple-600/90 backdrop-blur-md text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                  {proj.industry}
                </span>
              </div>

              {/* Text content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="font-extrabold text-sm text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    {proj.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="border-t border-slate-50 my-3.5 pt-3 space-y-3">
                  {/* Results box */}
                  <div className="p-2 bg-green-50 rounded-lg border border-green-100/50">
                    <span className="text-[9px] text-green-700 block uppercase font-bold tracking-wider leading-none">Outcome Metrics</span>
                    <span className="font-extrabold text-xs text-green-900 block mt-1">
                      {proj.results}
                    </span>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-[9px] font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                        {tech}
                      </span>
                    ))}
                    {proj.technologies.length > 3 && (
                      <span className="text-[9px] font-bold bg-slate-50 px-1.5 py-0.5 rounded text-slate-400">
                        +{proj.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveCaseStudy(proj)}
                  className="w-full mt-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-slate-100"
                >
                  View Case Study <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Case Study Modal Overlay */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-xl overflow-hidden relative"
            >
              {/* Modal header card banner */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-950 px-6 py-5 text-white flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-blue-300">
                    Client Case Study
                  </span>
                  <h4 className="font-extrabold text-md mt-0.5">{activeCaseStudy.title}</h4>
                </div>
                <button
                  onClick={() => setActiveCaseStudy(null)}
                  className="p-1.5 bg-slate-800/40 hover:bg-slate-800/80 rounded-lg text-slate-300 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>

              {/* Modal contents */}
              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs leading-relaxed text-slate-600">
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Service Category</span>
                    <span className="block font-bold text-slate-800">{activeCaseStudy.category}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Client Sector</span>
                    <span className="block font-bold text-slate-800">{activeCaseStudy.industry}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block">The Challenges</span>
                  <p>
                    The client struggled with low mobile responsiveness, poor local SEO keyword footprint in Lucknow, slow WordPress elements load speed, and complex manual booking operations.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block">Our Solutions</span>
                  <p className="whitespace-pre-line">{activeCaseStudy.summary}</p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest block">Technologies Employed</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {activeCaseStudy.technologies.map((tech, i) => (
                      <span key={i} className="font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-100 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-extrabold text-green-700 uppercase tracking-widest flex items-center gap-1">
                    <CheckCircle2 size={12} /> Key Project Results
                  </span>
                  <span className="block text-green-900 font-extrabold text-sm">{activeCaseStudy.results}</span>
                </div>

                <div className="border-t border-slate-100 pt-3 flex gap-2.5 items-start bg-slate-50 p-3.5 rounded-xl italic">
                  <MessageSquare className="text-blue-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-[11px] text-slate-600">
                      "RS Webify Pvt. Ltd. delivered exactly what we needed. Our site speed is blazing fast and leads are flowing in daily. Absolute professionals in Lucknow."
                    </p>
                    <span className="block text-[10px] font-bold text-slate-800 mt-1.5 not-italic">
                      — Project Director, Gomti Nagar
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
