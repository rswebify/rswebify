import React from "react";
import { Award, CheckCircle2, ShieldCheck, Users, Zap, Briefcase, HelpCircle, MapPin, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 sm:space-y-24 animate-fadeIn" id="about-page-container">
      
      {/* Upper header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-600 block">Our Profile & Mission</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          About RS Webify Pvt. Ltd.
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
          Lucknow's elite full-service software development and local search engine optimization agency operating from Aliganj.
        </p>
      </div>

      {/* Main Grid description */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-blue-100/50">
            <Sparkles size={12} /> ESTABLISHED 2021
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight tracking-tight">
            We bridge clean structural engineering with conversion science.
          </h3>
          
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Founded in Lucknow, Uttar Pradesh, RS Webify Pvt. Ltd. was established with a singular objective: to eliminate slow, poorly optimized visual builders and replace them with elite, hand-coded corporate architectures that load instantly.
          </p>
          
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Our core team operates directly from our Aliganj tech office, specializing in React.js, Custom Shopify themes, secure Node/MongoDB APIs, and robust WordPress structures. Every site we build is hand-optimized to achieve a near-perfect Google PageSpeed score.
          </p>
          
          <div className="border-t border-slate-100 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <span className="font-extrabold text-xs text-slate-950 block">Strict QA Protocol</span>
                <span className="text-xs text-slate-500 font-medium">Each module undergoes thorough mobile rendering tests.</span>
              </div>
            </div>
            
            <div className="flex gap-3 items-start">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl shrink-0">
                <Users size={18} />
              </div>
              <div>
                <span className="font-extrabold text-xs text-slate-950 block">Local Experts</span>
                <span className="text-xs text-slate-500 font-medium">Deeply familiar with Lucknow's commercial demographics.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual card */}
        <div className="lg:col-span-5 bg-white border border-slate-150 rounded-3xl p-6 shadow-md space-y-4">
          <div className="aspect-[4/3] bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden relative group">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&q=80"
              alt="Team collaborating"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold border-t border-slate-50 pt-3 px-1">
            <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-600" /> Aliganj, Lucknow, IN</span>
            <span className="text-blue-600">Active SLA</span>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <section className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-150 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[9px] uppercase tracking-widest text-purple-600 font-extrabold block">How We Operate</span>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">Our Core Operating Standards</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Absolute Speed Guarantee",
              desc: "We refuse to install heavy premium themes or clunky visual editors. All sites are fine-tuned to score 90+ on Core Web Vitals.",
              icon: <Zap className="text-blue-600" size={18} />
            },
            {
              title: "Transparent Specifications",
              desc: "No hidden charges. We use open-source custom scripts, standard frameworks, and clear development hours mapped to your initial budget.",
              icon: <Award className="text-purple-600" size={18} />
            },
            {
              title: "Dedicated Local SLA Support",
              desc: "Our Aliganj engineers are available for immediate call response, scheduled office consultations, and fast system maintenance updates.",
              icon: <Users className="text-teal-600" size={18} />
            }
          ].map((val, idx) => (
            <div key={idx} className="bg-white p-6 border border-slate-100 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-2.5 bg-slate-50 rounded-xl w-fit border border-slate-100">{val.icon}</div>
              <h5 className="font-extrabold text-sm text-slate-950">{val.title}</h5>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Agile Process */}
      <section className="space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[9px] uppercase tracking-widest text-blue-600 font-extrabold block">Delivery Roadmap</span>
          <h4 className="text-2xl font-black text-slate-950 tracking-tight">Our 4-Step Agile Design Process</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: "01", name: "Inquire & Estimate", desc: "Detailed specs mapping and budget cost calculation using standard tariffs." },
            { step: "02", name: "Wireframe Blueprint", desc: "We map out the landing layout, content schema, and call-to-action buttons." },
            { step: "03", name: "Performant Build", desc: "Our Aliganj developers hand-code components in React, Node, or optimized WordPress CMS." },
            { step: "04", name: "Speed Audit & Deploy", desc: "Strict caching, compression, and SEO keyword configurations prior to launch." }
          ].map((prc, idx) => (
            <div key={idx} className="p-6 bg-white border border-slate-150 rounded-2xl space-y-3 relative overflow-hidden group hover:border-blue-300 transition-colors">
              <span className="absolute top-2 right-4 font-mono text-3xl font-black text-slate-100 group-hover:text-blue-50 transition-colors">{prc.step}</span>
              <h5 className="font-extrabold text-sm text-slate-950 z-10 relative mt-2">{prc.name}</h5>
              <p className="text-xs text-slate-500 leading-relaxed z-10 relative font-medium">{prc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Careers hiring box */}
      <section className="p-8 sm:p-12 bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-5 animate-pulse" />
        <div className="space-y-3 text-center md:text-left relative z-10">
          <span className="px-3 py-1 bg-green-500/20 text-green-300 text-[9px] uppercase tracking-widest font-black rounded border border-green-500/10">
            Lucknow Careers
          </span>
          <h4 className="font-extrabold text-lg">We are looking for passionate developers & SEO managers!</h4>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-medium">
            Join our Aliganj development center. We offer competitive salaries, health coverage, and flexible remote schedules.
          </p>
        </div>
        <a
          href="mailto:careers@rswebify.in"
          className="px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs rounded-xl shadow shrink-0 text-center transition-colors uppercase tracking-wider relative z-10"
        >
          Email Your Portfolio
        </a>
      </section>

    </div>
  );
}
