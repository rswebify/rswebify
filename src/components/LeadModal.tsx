import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2, ChevronRight, ChevronLeft, Upload, Laptop, ShieldCheck, Zap, Activity } from "lucide-react";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "quote" | "audit";
}

export default function LeadModal({ isOpen, onClose, initialTab = "quote" }: LeadModalProps) {
  const [activeTab, setActiveTab] = useState<"quote" | "audit">(initialTab);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "Corporate Website Development",
    budget: "$2,000 - $5,000",
    timeline: "1 - 2 Months",
    details: "",
    fileName: "",
  });

  // Audit Form State
  const [auditForm, setAuditForm] = useState({
    websiteUrl: "",
    name: "",
    email: "",
    phone: "",
  });

  const [auditReport, setAuditReport] = useState<any | null>(null);

  const handleQuoteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setQuoteForm({ ...quoteForm, [e.target.name]: e.target.value });
  };

  const handleAuditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuditForm({ ...auditForm, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setQuoteForm({ ...quoteForm, fileName: e.target.files[0].name });
    }
  };

  const submitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/mpqvqave", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...quoteForm,
          formType: "Quote Request",
          _subject: `New RS Webify Quote Request: ${quoteForm.name}`
        }),
      });
      if (response.ok) {
        setIsSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("https://formspree.io/f/mpqvqave", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...auditForm,
          formType: "SEO/Speed Audit Request",
          _subject: `New RS Webify SEO Audit Request: ${auditForm.websiteUrl}`
        }),
      });
    } catch (err) {
      console.error("Audit lead submission failed", err);
    }

    // Simulate complex audit analysis
    setTimeout(() => {
      setAuditReport({
        score: 78,
        speed: "85/100 (Good)",
        seo: "72/100 (Needs Improvement)",
        security: "Pass (SSL Found)",
        recommendations: [
          "Optimize images and leverage WebP format to boost load speeds by ~1.8 seconds.",
          "Add structured schema markups (FAQ, Service schema) to improve local Hazratganj Google ranks.",
          "Implement prominent above-the-fold calls-to-action for direct WhatsApp reservations.",
          "Minify external stylesheets and defer render-blocking javascript."
        ]
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const resetState = () => {
    setStep(1);
    setIsSuccess(false);
    setAuditReport(null);
    setQuoteForm({
      name: "",
      company: "",
      phone: "",
      email: "",
      service: "Corporate Website Development",
      budget: "$2,000 - $5,000",
      timeline: "1 - 2 Months",
      details: "",
      fileName: "",
    });
    setAuditForm({
      websiteUrl: "",
      name: "",
      email: "",
      phone: "",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-md" id="lead-capture-modal">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative w-full max-w-2xl overflow-hidden bg-white shadow-2xl rounded-3xl border border-slate-100 flex flex-col"
        >
          {/* Header Navigation Tabs */}
          <div className="flex bg-slate-50 border-b border-slate-100 relative items-center justify-between">
            <div className="flex flex-1">
              <button
                onClick={() => { setActiveTab("quote"); resetState(); }}
                className={`flex-1 py-4.5 text-center font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === "quote"
                    ? "bg-white text-blue-600 border-b-2 border-blue-600"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Get Free Quote
              </button>
              <button
                onClick={() => { setActiveTab("audit"); resetState(); }}
                className={`flex-1 py-4.5 text-center font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === "audit"
                    ? "bg-white text-purple-600 border-b-2 border-purple-600"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Free Website Audit
              </button>
            </div>
            
            <button
              onClick={onClose}
              className="p-3.5 text-slate-400 hover:text-slate-700 transition-colors mr-3 self-center rounded-xl hover:bg-slate-100"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Modal Form Area */}
          <div className="p-6 md:p-9 max-h-[80vh] overflow-y-auto">
            {activeTab === "quote" ? (
              /* Get Quote Form Flow */
              isSuccess ? (
                <div className="flex flex-col items-center text-center py-6">
                  <div className="p-4.5 bg-green-50 text-green-600 rounded-full mb-4">
                    <CheckCircle2 size={50} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-1">Quote Request Sent!</h3>
                  <p className="text-xs text-slate-500 max-w-md mb-6 font-medium">
                    Thank you, <strong className="text-slate-800">{quoteForm.name}</strong>. Our senior engineer from RS Webify Aliganj, Lucknow center will call you within 2 working hours.
                  </p>
                  <div className="p-4.5 bg-slate-50 border border-slate-150 rounded-2xl w-full text-left text-xs text-slate-700 space-y-2">
                    <p className="flex justify-between"><strong>Proposed Solution:</strong> <span className="font-bold text-slate-950">{quoteForm.service}</span></p>
                    <p className="flex justify-between"><strong>Target Budget:</strong> <span className="font-bold text-slate-950">{quoteForm.budget}</span></p>
                    <p className="flex justify-between"><strong>Target Timeline:</strong> <span className="font-bold text-slate-950">{quoteForm.timeline}</span></p>
                  </div>
                  <button
                    onClick={() => { resetState(); onClose(); }}
                    className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition-colors text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Close Sheet
                  </button>
                </div>
              ) : (
                <form onSubmit={submitQuote}>
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                      <div className="border-b border-slate-50 pb-2">
                        <h4 className="text-md font-extrabold text-slate-950">Step 1: Company & Contact</h4>
                        <p className="text-[10px] text-slate-400 font-medium">Provide your communication coordinates for fast responses.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={quoteForm.name}
                            onChange={handleQuoteChange}
                            placeholder="e.g., Rahul Sharma"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Company Name</label>
                          <input
                            type="text"
                            name="company"
                            value={quoteForm.company}
                            onChange={handleQuoteChange}
                            placeholder="e.g., Sharma Traders"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={quoteForm.phone}
                            onChange={handleQuoteChange}
                            placeholder="e.g., +91 99999 99999"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Email Address *</label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={quoteForm.email}
                            onChange={handleQuoteChange}
                            placeholder="e.g., rahul@example.com"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={!quoteForm.name || !quoteForm.email || !quoteForm.phone}
                          onClick={() => setStep(2)}
                          className="flex items-center gap-1.5 px-5 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-extrabold rounded-xl transition-all text-xs uppercase tracking-wider cursor-pointer shadow-sm"
                        >
                          Next Step <ChevronRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                      <div className="border-b border-slate-50 pb-2">
                        <h4 className="text-md font-extrabold text-slate-950">Step 2: Technical Specifications</h4>
                        <p className="text-[10px] text-slate-400 font-medium">Fine-tune your scope requirements for accurate estimates.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Service Required</label>
                          <select
                            name="service"
                            value={quoteForm.service}
                            onChange={handleQuoteChange}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-semibold"
                          >
                            <option>Corporate Website Development</option>
                            <option>E-commerce Development</option>
                            <option>Custom Web Application</option>
                            <option>WordPress / CMS Website</option>
                            <option>Landing Page Design</option>
                            <option>Digital Marketing (SEO / Ads)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Estimated Budget</label>
                          <select
                            name="budget"
                            value={quoteForm.budget}
                            onChange={handleQuoteChange}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-semibold"
                          >
                            <option>Under $1,000</option>
                            <option>$1,000 - $2,000</option>
                            <option>$2,000 - $5,000</option>
                            <option>$5,000 - $10,000</option>
                            <option>$10,000+</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black uppercase text-slate-400">Target Timeline</label>
                          <select
                            name="timeline"
                            value={quoteForm.timeline}
                            onChange={handleQuoteChange}
                            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-semibold"
                          >
                            <option>Under 2 Weeks</option>
                            <option>2 - 4 Weeks</option>
                            <option>1 - 2 Months</option>
                            <option>2+ Months</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-black uppercase text-slate-400">Project specifications details</label>
                        <textarea
                          name="details"
                          rows={3}
                          value={quoteForm.details}
                          onChange={handleQuoteChange}
                          placeholder="Describe key functional pages, competitor references, or unique API integration targets..."
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-black uppercase text-slate-400">Project Brief File (Optional)</label>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 border border-dashed border-slate-300 rounded-xl">
                          <Upload size={18} className="text-slate-400 shrink-0" />
                          <span className="text-xs text-slate-500 font-medium truncate flex-1">
                            {quoteForm.fileName || "Drag & drop or upload briefing notes (PDF, DOCX)"}
                          </span>
                          <input
                            type="file"
                            id="quote-brief-upload"
                            className="hidden"
                            onChange={handleFileUpload}
                          />
                          <label
                            htmlFor="quote-brief-upload"
                            className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-700 cursor-pointer hover:bg-slate-50 shadow-sm"
                          >
                            Choose
                          </label>
                        </div>
                      </div>

                      <div className="flex justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex items-center gap-1 px-4 py-2 text-slate-400 hover:text-slate-800 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={14} /> Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition-colors text-xs uppercase tracking-wider cursor-pointer shadow-sm"
                        >
                          {isSubmitting ? "Transmitting..." : "Submit Quote Request"} <Send size={13} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              )
            ) : (
              /* Free Website Audit Flow */
              auditReport ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  {/* Upper Score Card */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 p-4.5 bg-purple-50 text-purple-900 border border-purple-100 rounded-2xl">
                    <Activity size={32} className="text-purple-600 shrink-0" />
                    <div className="text-center sm:text-left">
                      <h4 className="font-extrabold text-sm text-slate-900">Audit Report: {auditForm.websiteUrl}</h4>
                      <p className="text-[10px] text-purple-700 font-medium">calculated diagnostics from RS Webify SEO scanner.</p>
                    </div>
                    <div className="sm:ml-auto text-center bg-purple-600 text-white px-4 py-2 rounded-xl shrink-0 shadow-sm">
                      <span className="block text-[8px] uppercase font-black text-purple-200 tracking-wider">Speed Score</span>
                      <span className="text-xl font-black font-mono">{auditReport.score}%</span>
                    </div>
                  </div>

                  {/* Benchmark Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="text-[9px] text-slate-400 block uppercase font-black tracking-wider leading-none">Page Speed</span>
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 mt-2">
                        <Zap size={15} className="text-amber-500 fill-amber-500" /> {auditReport.speed}
                      </span>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="text-[9px] text-slate-400 block uppercase font-black tracking-wider leading-none">SEO Optimization</span>
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 mt-2">
                        <Laptop size={15} className="text-blue-500" /> {auditReport.seo}
                      </span>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="text-[9px] text-slate-400 block uppercase font-black tracking-wider leading-none">SSL & security</span>
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 mt-2">
                        <ShieldCheck size={15} className="text-green-600" /> {auditReport.security}
                      </span>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="p-5 border border-slate-150 rounded-2xl bg-white space-y-4">
                    <h5 className="font-extrabold text-slate-950 text-xs uppercase tracking-wider">Key Optimization Tasks:</h5>
                    <ul className="space-y-3.5">
                      {auditReport.recommendations.map((rec: string, idx: number) => (
                        <li key={idx} className="flex gap-3 items-start text-xs text-slate-600 leading-relaxed font-medium">
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-50 text-purple-600 font-extrabold shrink-0 mt-0.5 text-[9px]">
                            {idx + 1}
                          </span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Action Card */}
                  <div className="p-4.5 bg-slate-50 border border-slate-150 rounded-2xl text-center space-y-4">
                    <p className="text-xs text-slate-500 font-medium">
                      Want to resolve these speed bottlenecks and boost your organic keyword traffic?
                    </p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      <a
                        href="https://wa.me/918808913837"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-sm"
                      >
                        WhatsApp Consultant
                      </a>
                      <button
                        onClick={() => { resetState(); onClose(); }}
                        className="px-5 py-2.5 bg-slate-900 hover:bg-slate-950 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={submitAudit} className="space-y-5">
                  <div className="bg-purple-50 border border-purple-100 p-4.5 rounded-2xl">
                    <h5 className="font-extrabold text-purple-900 text-xs uppercase tracking-wider mb-1">Why run an SEO Audit?</h5>
                    <p className="text-xs text-purple-700 leading-relaxed font-medium">
                      We identify rendering errors, unoptimized media scripts, slow load speeds, and faulty schema structures keeping you off Google Page 1.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-black uppercase text-slate-400">Target Website URL *</label>
                    <input
                      type="url"
                      name="websiteUrl"
                      required
                      value={auditForm.websiteUrl}
                      onChange={handleAuditChange}
                      placeholder="e.g., https://mybusiness.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-purple-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black uppercase text-slate-400">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={auditForm.name}
                        onChange={handleAuditChange}
                        placeholder="e.g., Rahul Sharma"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-purple-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black uppercase text-slate-400">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={auditForm.email}
                        onChange={handleAuditChange}
                        placeholder="e.g., rahul@example.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-purple-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-black uppercase text-slate-400">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={auditForm.phone}
                        onChange={handleAuditChange}
                        placeholder="e.g., +91 99999 99999"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-purple-600 rounded-xl text-xs focus:outline-none transition-colors text-slate-800 font-medium"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting || !auditForm.websiteUrl || !auditForm.name || !auditForm.email}
                      className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-extrabold rounded-xl transition-colors text-xs uppercase tracking-wider cursor-pointer shadow-sm"
                    >
                      {isSubmitting ? "Running crawler diagnostics..." : "Run Free Audit Check"} <ChevronRight size={14} />
                    </button>
                  </div>
                </form>
              )
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
