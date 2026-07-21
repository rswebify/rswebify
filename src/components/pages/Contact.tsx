import React, { useState } from "react";
import { Phone, MessageCircle, MapPin, Mail, Clock, CheckCircle2, MessageSquare, Compass, Send } from "lucide-react";

interface ContactProps {
  onOpenAudit: () => void;
}

export default function Contact({ onOpenAudit }: ContactProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Corporate Website Development",
    details: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("https://formspree.io/f/mpqvqave", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...form,
          _subject: `New RS Webify Contact Form Submission: ${form.name}`
        }),
      });
      if (response.ok) {
        setSuccess(true);
        setForm({
          name: "",
          email: "",
          phone: "",
          service: "Corporate Website Development",
          details: "",
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600">Get in Touch</span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Contact Our Lucknow Office</h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Schedule an in-office consultation at Kapoorthala, Aliganj or send us a request for a free technical cost estimate.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Office details, call buttons, landmark details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 border-b border-slate-50 pb-2">Corporate Office Details</h3>
            
            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex gap-3">
                <MapPin className="text-blue-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="block font-black text-slate-900">Aliganj Headquarters</span>
                  <span>Sector B, Aliganj, Lucknow, Uttar Pradesh 226024</span>
                  <span className="block text-[10px] text-slate-400 mt-1 font-bold">Landmark: Close proximity to Kapoorthala Crossing</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="text-blue-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="block font-black text-slate-900">Direct Consultation Hotline</span>
                  <a href="tel:+918318913837" className="hover:underline text-blue-600 font-bold">+91 83189 13837</a>
                </div>
              </div>

              <div className="flex gap-3">
                <MessageCircle className="text-green-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="block font-black text-slate-900">WhatsApp Business Support</span>
                  <a href="https://wa.me/918808913837" target="_blank" rel="noopener noreferrer" className="hover:underline text-green-600 font-bold">+91 88089 13837</a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="text-purple-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="block font-black text-slate-900">Email Accounts Inquiries</span>
                  <a href="mailto:contact@rswebify.in" className="hover:underline font-bold">contact@rswebify.in</a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="text-teal-600 shrink-0 mt-0.5" size={16} />
                <div>
                  <span className="block font-black text-slate-900">Operational Hours</span>
                  <span>Monday - Saturday: 9:30 AM to 6:30 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick SLA checklist */}
          <div className="p-5 bg-slate-50 border border-slate-100 rounded-xl space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900">Our Guaranteed Response SLAs:</h4>
            <ul className="text-xs text-slate-600 space-y-2 font-bold">
              <li className="flex gap-1.5 items-center"><CheckCircle2 className="text-green-500" size={14} /> Email inquiries answered within 4 hours</li>
              <li className="flex gap-1.5 items-center"><CheckCircle2 className="text-green-500" size={14} /> Phone consultation within 15 minutes</li>
              <li className="flex gap-1.5 items-center"><CheckCircle2 className="text-green-500" size={14} /> Comprehensive quotes drafted in 24 hours</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Multi-step Quote submission form */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-900">Draft Your Specifications</h3>
            <p className="text-[11px] text-slate-400">Fill out this 5-field consultation form to trigger immediate pricing quotes from our engineers.</p>
          </div>

          {success ? (
            <div className="p-6 bg-green-50 border border-green-100 rounded-xl space-y-3 text-center">
              <CheckCircle2 className="mx-auto text-green-600" size={32} />
              <h4 className="font-extrabold text-xs text-green-800">Inquiry Received Successfully!</h4>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                Thank you for submitting your project specs. An engineer from our Aliganj team will contact you shortly over phone or WhatsApp.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs rounded-xl"
              >
                Submit New Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase text-slate-400">Your Full Name</label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="E.g., Dr. Shivam Soni"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase text-slate-400">Your Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="E.g., +91 88089 13837"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase text-slate-400">Your Business Email</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="E.g., info@yourclinic.com"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase text-slate-400">Target Digital Solution</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800 font-medium"
                >
                  <option>Corporate Website Development</option>
                  <option>E-commerce & Storefront Hubs</option>
                  <option>WordPress & CMS Web Design</option>
                  <option>Local Lucknow SEO Campaign</option>
                  <option>Website Speed Optimization</option>
                  <option>Custom CRM / ERP Portal</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase text-slate-400">Project specifications details</label>
                <textarea
                  rows={4}
                  required
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Describe your design specifications, page count, or current website load speeds..."
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-800"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2"
              >
                <Send size={14} /> {loading ? "Transmitting Specs..." : "Send Request For Free Quote"}
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Free Audit teaser */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="font-extrabold text-sm">Need a Technical SEO Performance Review first?</h4>
          <p className="text-xs text-slate-400">Our engineers will draft a comprehensive 9-point score sheet of your current domain for free.</p>
        </div>
        <button
          onClick={onOpenAudit}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-lg shadow"
        >
          Request Free Audit Report
        </button>
      </section>

    </div>
  );
}
